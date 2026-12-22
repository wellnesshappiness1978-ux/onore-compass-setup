import { describe, expect, it } from "vitest";
import { consultationAnchor, consultationAnswerFormat, consultationContext } from "./consultation-context";
import { consultationHeadings } from "../consultation-card";
import { PRECISION_MODELS } from "./precision-reading.server";
import { consultationInstructions } from "./consultation.server";
import { consultationRequestSchema } from "../consultation-request";
import { bloomLine, bloomMonthSummary } from "./bloom-months";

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
  it("answers hesitation with root cause, move-or-settle grounds and two options, without changing lengths", () => {
    const f = consultationAnswerFormat("ja");
    for (const s of ["ROOT CAUSE", "MOVE OR SETTLE", "TWO OPTIONS AND A FIRST STEP", "BLOOM MONTHS AND WHEN TO MOVE", "Roughly 200–450 Japanese characters", "At most about 700 Japanese characters", "never estimate months yourself"]) expect(f).toContain(s);
  });
});

describe("consultation instructions with calendar and bloom months", () => {
  const person = { ...profile, birthTime: "" };
  const message = (text: string) => [{ id: "1", role: "user", parts: [{ type: "text", text }] }];
  const build = (extra: Record<string, unknown> = {}, text = "私の2027年の開花月はいつ？") => consultationInstructions(consultationRequestSchema.parse({ profile: person, language: "ja", day: "2026-12-22", messages: message(text), ...extra }), "2026-12-22").instructions;
  it("adds one calendar block and the subject's own bloom months", () => {
    const text = build();
    expect(text.match(/\[今日の暦・時代背景\]/g)).toHaveLength(1);
    expect(text).toContain("本日の節目 2026-12-22 冬至・一陽来復");
    expect(text).toContain(`- あなた: ${bloomLine(bloomMonthSummary(person, 2027)!)}`);
  });
  it("answers a named milestone on another day", () => {
    expect(consultationInstructions(consultationRequestSchema.parse({ profile: person, language: "ja", day: "2027-01-20", messages: message("立春から何が変わりますか") }), "2027-01-20").instructions).toContain("質問で触れられた節目 2027-02-04 立春");
  });
  it("uses the selected member's birth date, never the owner's", () => {
    const member = { ...person, birthDate: "1962-11-03" };
    const text = build({ profile: member, ownerProfile: person, targetLabel: "花子" });
    expect(text).toContain(`- 花子: ${bloomLine(bloomMonthSummary(member, 2027)!)}`);
    expect(text).not.toContain(`: ${bloomLine(bloomMonthSummary(person, 2027)!)}`);
  });
  it("gives every group member their own line and omits the owner's", () => {
    const text = build({ group: { name: "G", members: [{ name: "太郎", birthDate: "1962-11-03" }, { name: "花子", birthDate: "2001-08-29" }] } });
    expect(text).toContain(`- 太郎: ${bloomLine(bloomMonthSummary({ birthDate: "1962-11-03", birthTime: "", birthTimeUnknown: true }, 2027)!)}`);
    expect(text).toContain("- 花子: ");
    expect(text).not.toContain(`: ${bloomLine(bloomMonthSummary(person, 2027)!)}`);
  });
  it("keeps the added input small, also for a 101-person group", () => {
    const added = (text: string) => { const from = text.indexOf("[今日の暦・時代背景]"), bloomAt = text.indexOf("年 開花月サマリー]"); const end = text.indexOf("\n", text.indexOf("\n- ", bloomAt)); return { from, bloomAt, size: text.slice(from).split("\nRules:")[0]!.length, end }; };
    const self = build();
    expect(added(self).from).toBeGreaterThan(0);
    const calendar = self.slice(self.indexOf("[今日の暦・時代背景]"), self.indexOf("[2027年 開花月サマリー]"));
    const bloom = self.slice(self.indexOf("[2027年 開花月サマリー]")).split("\n").slice(0, 2).join("\n");
    expect(calendar.length + bloom.length).toBeLessThan(1700);
    const big = build({ group: { name: "G", members: Array.from({ length: 101 }, (_, i) => ({ name: `メンバー${i}番`, birthDate: `19${60 + (i % 39)}-0${1 + (i % 9)}-1${i % 9}` })) } });
    const bigBloom = big.slice(big.indexOf("[2027年 開花月サマリー]")).split("\n").slice(0, 2).join("\n");
    expect(bigBloom).toContain("101人分集計");
    expect(bigBloom.length).toBeLessThan(900);
  });
});

