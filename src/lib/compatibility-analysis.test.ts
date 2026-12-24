import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { analyzeCompatibility, compatibilityResultNeedsReset, type PartnerInput } from "./compatibility-analysis";
import { compatibilityReadingJa } from "./compatibility-reading-ja";
import { readingThemes, relationshipKinds } from "./compatibility-context";

const owner = { name: "山田花子", nameRomaji: "HANAKO YAMADA", birthDate: "1990-04-12", birthTime: "09:30", birthTimeUnknown: false, birthPlace: "東京都", birthCity: "", bloodType: "A", siblingOrder: "first", gender: "female" };
const partner: PartnerInput = { name: "佐藤太郎", nameKana: "", birthDate: "1988-11-03", birthTime: "", birthPlace: "", birthCity: "", bloodType: "", siblingOrder: "", gender: "undisclosed" };

describe("three-section compatibility reading", () => {
  it("uses exact headings and the requested Japanese lengths for every branch", () => {
    const result = analyzeCompatibility(owner, partner, "ja");
    expect(result?.titles).toEqual(["各占術での相性ポイント", "総合診断", "お２人の注意点とアドバイス"]);
    for (const same of [true, false]) for (const emotion of [true, false, null]) for (const behavior of [true, false, null]) {
      const readings = compatibilityReadingJa({ rhythm: "違いが刺激にも摩擦にもなりやすい", sameOutlook: same, sameEnergy: same, sameMotivation: same, sameEmotion: emotion, namesAvailable: same, sameBehavior: behavior });
      const ranges = [[450, 550], [730, 880], [270, 340]] as const;
      readings.forEach((text, i) => {
        const range = ranges[i];
        if (!range) return;
        const count = [...text.replace(/\s/g, "")].length;
        expect(count).toBeGreaterThanOrEqual(range[0]);
        expect(count).toBeLessThanOrEqual(range[1]);
        expect(text).not.toMatch(/通変星|太陽星座|命式|ASC/);
      });
    }
  });
  it("keeps strengths free of cautions and advice across traits, themes and relationships", () => {
    for (const same of [true, false]) for (const sameEmotion of [true, false, null]) for (const sameBehavior of [true, false, null]) for (const theme of readingThemes) for (const relationship of relationshipKinds) for (const outlookA of ["火", "地", "風", "水", ""]) {
      const signals = { rhythm: "", sameOutlook: same, sameEnergy: same, sameMotivation: same, sameEmotion, namesAvailable: same, sameBehavior, outlookA, outlookB: "水" };
      for (const concern of ["", "返信が遅くて不安です", "あ".repeat(80)]) {
        const texts = compatibilityReadingJa(signals, { theme, relationship, concern });
        expect(texts[0]).not.toMatch(/ください|しましょう|確かめ|注意|改善|ただし|摩擦|衝突|不満|必要|すべき/);
        texts.forEach((text, i) => {
          const range = [[450, 550], [730, 880], [270, 340]][i];
          if (!range) return;
          expect([...text.replace(/\s/g, "")].length).toBeGreaterThanOrEqual(range[0] ?? 0);
          expect([...text.replace(/\s/g, "")].length).toBeLessThanOrEqual(range[1] ?? 0);
          expect(text).not.toMatch(/通変星|太陽星座|命式|ASC/);
        });
      }
    }
  });
  it("follows both the selected relationship and the entered concern", () => {
    const distance = analyzeCompatibility(owner, partner, "ja", { theme: "connection", relationship: "romance", concern: "返信が遅くて不安です" });
    const work = analyzeCompatibility(owner, partner, "ja", { theme: "work", relationship: "hierarchy" });
    expect(distance?.sentences[1]).toContain("次に話せる目安");
    expect(distance?.sentences[1]).toContain("返信が遅くて不安です");
    expect(work?.sentences[1]).toContain("上司と部下");
    expect(work?.sentences[1]).toContain("担当と期限");
    expect(work?.sentences[0]).toBe(distance?.sentences[0]);
  });
  it("keeps all seven locales complete and rejects invalid birth dates", () => {
    for (const language of ["ja", "en", "zh-CN", "zh-TW", "ko", "es", "fr"] as const) {
      const result = analyzeCompatibility(owner, partner, language);
      expect(result?.sentences).toHaveLength(3);
      expect(result?.sentences.every(Boolean)).toBe(true);
    }
    expect(analyzeCompatibility(owner, { ...partner, birthDate: "bad" }, "ja")).toBeNull();
  });
  it("responds to different calculated inputs rather than returning one fixed reading", () => {
    expect(analyzeCompatibility(owner, partner, "ja")?.sentences).not.toEqual(analyzeCompatibility(owner, { ...partner, birthDate: owner.birthDate, birthTime: owner.birthTime, birthPlace: owner.birthPlace }, "ja")?.sentences);
  });
});

describe("Phase B preserves compatibility and exact subjects", () => {
  it("keeps the previously calculated score and all three prose fields unchanged", () => {
    const result = analyzeCompatibility(owner, partner, "ja")!;
    expect(result.score).toBe(48);
    expect(result.sentences.map(text => createHash("sha256").update(text).digest("hex"))).toEqual([
      "6d27aeb3ef72e660afd2b16a19eee47bf43fa47c3538e8787b2288e7fcedf2c8",
      "65f7208608410d17198b58a6fe91dff158399680c31ddd4c60813ce0d020afd4",
      "5e0170125aee494e17a5d5ca1b4deb6b597bd57ed2cb051943839f3d42513d82",
    ]);
  });
  it("uses the entered partner independently and never fills missing pair data", () => {
    const other = { ...partner, birthDate: "1980-01-01" };
    const original = analyzeCompatibility(owner, other, "ja")!.readingEvidence;
    expect(original.contrasts[0]?.a).toEqual({ trait: "expression", methods: ["sun", "pillars", "zodiac"] });
    expect(original.contrasts[0]?.b).toEqual({ trait: "steadiness", methods: ["sun", "zodiac", "animal"] });
    expect(analyzeCompatibility(owner, { ...other, birthDate: "2000-08-15" }, "ja")!.readingEvidence).not.toEqual(original);
    expect(analyzeCompatibility({ ...owner, birthDate: "1991-02-06" }, other, "ja")!.readingEvidence).not.toEqual(original);
    expect(analyzeCompatibility(owner, { ...other, birthDate: "" }, "ja")).toBeNull();
  });
  it("swaps attribution with the actual two birth inputs in every language", () => {
    const other = { ...partner, birthDate: "1980-01-01" };
    const reverseOwner = { ...owner, name: other.name, birthDate: other.birthDate, birthTime: other.birthTime, birthTimeUnknown: true, nameRomaji: "", birthPlace: "", bloodType: "" };
    const reversePartner = { ...partner, name: owner.name, birthDate: owner.birthDate, birthTime: owner.birthTime, birthPlace: owner.birthPlace, bloodType: "A" as const };
    for (const lang of ["ja", "en", "zh-CN", "zh-TW", "ko", "es", "fr"] as const) {
      const e = analyzeCompatibility(owner, other, lang)!.readingEvidence;
      const swapped = analyzeCompatibility(reverseOwner, reversePartner, lang)!.readingEvidence;
      expect(swapped.contrasts).toEqual(e.contrasts.map(x => ({ a: x.b, b: x.a })));
      expect(swapped.overlaps).toEqual(e.overlaps.map(x => ({ trait: x.trait, a: x.b, b: x.a })));
    }
  });
});


describe('compatibility result presentation reset', () => {
  it('keeps a completed manual result while usage or equal profile objects re-render', () => {
    const key = JSON.stringify([owner, partner, 'ja']);
    expect(compatibilityResultNeedsReset(key, JSON.stringify([{ ...owner }, { ...partner }, 'ja']), 'manual')).toBe(false);
  });
  it('clears a manual result when the selected person, birth input or language actually changes', () => {
    const key = JSON.stringify([owner, partner, 'ja']);
    expect(compatibilityResultNeedsReset(key, JSON.stringify([owner, { ...partner, birthDate: '2000-08-15' }, 'ja']), 'manual')).toBe(true);
    expect(compatibilityResultNeedsReset(key, JSON.stringify([{ ...owner, birthDate: '1980-01-15' }, partner, 'ja']), 'manual')).toBe(true);
    expect(compatibilityResultNeedsReset(key, JSON.stringify([owner, partner, 'en']), 'manual')).toBe(true);
  });
  it('does not reset the registered-member path through the manual-input effect', () => {
    expect(compatibilityResultNeedsReset('old', 'new', 'members')).toBe(false);
  });
});
