import { describe, expect, it } from "vitest";
import { bloomBlock, bloomLine, bloomMonthSummary } from "./bloom-months";

const person = (birthDate: string) => ({ birthDate, birthTime: "", birthTimeUnknown: true });

describe("2027 bloom-month summary", () => {
  it("is deterministic and returns three tailwind and two settling months without overlap", () => {
    for (const date of ["1990-05-10", "1962-11-03", "1975-02-04", "2001-08-29", "1988-12-31"]) {
      const a = bloomMonthSummary(person(date), 2027)!, b = bloomMonthSummary(person(date), 2027)!;
      expect(a).toEqual(b);
      expect(a.tailwind).toHaveLength(3);
      expect(a.settle).toHaveLength(2);
      const months = [...a.tailwind, ...a.settle].map(x => x.month);
      expect(new Set(months).size).toBe(5);
      for (const m of months) { expect(m).toBeGreaterThanOrEqual(1); expect(m).toBeLessThanOrEqual(12); }
      for (const x of [...a.tailwind, ...a.settle]) expect(x.reasons.length).toBeGreaterThan(0);
      expect(Math.min(...a.tailwind.map(x => x.score))).toBeGreaterThanOrEqual(Math.max(...a.settle.map(x => x.score)));
    }
  });
  it("orders ties by the earlier month", () => {
    const s = bloomMonthSummary(person("1990-05-10"), 2027)!;
    for (let i = 1; i < s.tailwind.length; i++) {
      const p = s.tailwind[i - 1]!, c = s.tailwind[i]!;
      expect(p.score > c.score || (p.score === c.score && p.month < c.month)).toBe(true);
    }
  });
  it("differs between people and returns nothing for an invalid date", () => {
    const lines = ["1990-05-10", "1962-11-03", "1975-02-04", "2001-08-29"].map(d => bloomLine(bloomMonthSummary(person(d), 2027)!));
    expect(new Set(lines).size).toBeGreaterThan(1);
    expect(bloomMonthSummary(person(""), 2027)).toBeNull();
  });
  it("computes each group member from their own birth date, never the owner's", () => {
    const owner = bloomLine(bloomMonthSummary(person("1990-05-10"), 2027)!);
    const taro = bloomLine(bloomMonthSummary(person("1962-11-03"), 2027)!);
    const hana = bloomLine(bloomMonthSummary(person("2001-08-29"), 2027)!);
    expect(new Set([owner, taro, hana]).size).toBe(3);
    const block = bloomBlock({ year: 2027, subject: { label: "あなた", person: person("1990-05-10") }, group: [{ name: "太郎", birthDate: "1962-11-03" }, { name: "花子", birthDate: "2001-08-29" }] });
    expect(block).toContain(`- 太郎: ${taro}`);
    expect(block).toContain(`- 花子: ${hana}`);
    expect(block).not.toContain(owner);
    expect(block).not.toContain("あなた");
  });
  it("uses the selected person's own values for a single subject", () => {
    const block = bloomBlock({ year: 2027, subject: { label: "花子", person: person("2001-08-29") } });
    expect(block).toContain(`- 花子: ${bloomLine(bloomMonthSummary(person("2001-08-29"), 2027)!)}`);
    expect(block.split("\n")).toHaveLength(2);
  });
  it("keeps a 101-person group small and adds only members named in the question", () => {
    const group = Array.from({ length: 101 }, (_, i) => ({ name: `メンバー${i}番`, birthDate: `19${60 + (i % 39)}-0${1 + (i % 9)}-1${i % 9}` }));
    const block = bloomBlock({ year: 2027, group, latestQuestion: "メンバー7番の開花月は？" });
    expect(block).toContain("101人分集計");
    expect(block).toContain("- メンバー7番: ");
    expect(block.split("\n")).toHaveLength(3);
    expect(block.length).toBeLessThan(1100);
    expect(bloomBlock({ year: 2027, group: group.slice(0, 12) }).length).toBeLessThan(2400);
  });
  it("carries no guarantee wording", () => {
    const block = bloomBlock({ year: 2027, subject: { label: "あなた", person: person("1990-05-10") } });
    for (const banned of ["必ず", "絶対", "確実に", "保証"]) expect(block).not.toContain(banned);
    expect(block).toContain("never promise");
  });
});
