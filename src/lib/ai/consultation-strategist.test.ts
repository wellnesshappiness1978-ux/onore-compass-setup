import { describe, expect, it } from "vitest";
import { consultationAnchor, consultationAnswerFormat, consultationContext } from "./consultation-context";
import { consultationHeadings } from "../consultation-card";
import { PRECISION_MODELS } from "./precision-reading.server";

const profile = { nameKanji: "", nameKana: "", nameRomaji: "", birthDate: "1990-05-10", birthTime: "", birthTimeUnknown: true, birthPlace: "東京都", birthCity: "", bloodType: "A", siblingOrder: "", gender: "undisclosed" as const };

describe("consultation strategist context", () => {
  it("passes the three cross-analysis blocks", () => {
    const c = consultationContext(profile, "2026-12-09", { goalThemes: ["work"] as never });
    expect(c.crossAnalysis).toContain("[収束シグナル]");
    expect(c.crossAnalysis).toContain("[表と内面のギャップ]");
    expect(c.crossAnalysis).toContain("[焦点メモ]");
  });
  it("anchors member relationship and background", () => {
    const a = consultationAnchor({ targetLabel: "花子", isSelf: false, goal: "仕事", relationshipType: "boss", bloodType: "O", siblingOrder: "2人・長子" });
    expect(a).toContain("花子");
    expect(a).toContain("boss");
    expect(a).toContain("仕事");
    expect(a).toContain("blood O");
  });
  it("keeps each group member's own values, never the owner's", () => {
    const a = consultationAnchor({ isSelf: false, bloodType: "A", group: { name: "G", members: [{ name: "太郎", relationshipType: "friend", bloodType: "B" }] } });
    expect(a).toContain("太郎 (relationship friend; background blood B)");
    expect(a).not.toContain("blood A");
  });
  it("uses free goal and owner address when nothing selected", () => {
    const a = consultationAnchor({ isSelf: true });
    expect(a).toContain("free");
    expect(a).toContain("あなた");
  });
});

describe("consultation answer format", () => {
  it("offers the four localized headings in order, for action consultations only", () => {
    for (const lang of Object.keys(consultationHeadings) as (keyof typeof consultationHeadings)[]) {
      const f = consultationAnswerFormat(lang);
      const idx = consultationHeadings[lang].map(h => f.indexOf(`### ${h}`));
      expect(idx.every(i => i >= 0)).toBe(true);
      expect([...idx].sort((x, y) => x - y)).toEqual(idx);
      expect(f).not.toMatch(/exactly FOUR/i);
    }
  });
  it("answers the question first, obeys brevity requests and never retells the personality", () => {
    const f = consultationAnswerFormat("ja");
    for (const s of ["QUESTION FIRST", "THE USER'S INSTRUCTIONS WIN", "余分な情報は要りません", "No two-option block, no lucky phrase", "at most ONE point from crossAnalysis", "yearOutlook"]) expect(f).toContain(s);
  });
  it("keeps the meta, analogy and disclaimer bans", () => {
    const f = consultationAnswerFormat("ja");
    for (const s of ["たとえば", "〜のように", "参考値に", "disclaimer"]) expect(f).toContain(s);
  });
  it("supplies this year and next year from existing calculations", () => {
    const y = consultationContext(profile, "2026-12-09").yearOutlook;
    expect(y.thisYear.year).toBe(2026);
    expect(y.nextYear.year).toBe(2027);
    expect(y.thisYear.yearPillar.startsWith("丙午")).toBe(true);
    expect(y.nextYear.yearPillar.startsWith("丁未")).toBe(true);
    // 1990-05-10 → 5+1+0+2+0+2+7 = 17 → 8
    expect(y.nextYear.numerologyPersonalYear).toBe(8);
    expect(y.thisYear.numerologyPersonalYear).toBe(7);
    expect(y.nextYear.nineStarCenter).toBe(9);
    expect(y.nextYear.honmeiSeat).not.toBeNull();
    expect(y.nextYear.pillarToDayMaster).not.toBeNull();
  });
  it("keeps the realtime model on Neon", () => {
    expect(PRECISION_MODELS.realtime).toBe("google/gemini-4-neon");
  });
});
