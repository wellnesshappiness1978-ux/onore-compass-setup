import { describe, expect, it } from "vitest";
import * as A from "astronomy-engine";
import { ERA_BASELINE, MILESTONES, calendarBasics, eraCalendarBlock, eraContextFor, milestoneFor, milestoneForQuestion, moonPhaseOf } from "./era-calendar-context";
import { solarBoundaries } from "../solar-calendar";
import { rokuyo } from "../calendar-traditions";

const jst = (d: Date) => new Date(d.getTime() + 9 * 3600000).toISOString().slice(0, 10);

describe("era calendar context", () => {
  it("holds the nine priority milestones in date order", () => {
    expect(MILESTONES).toHaveLength(9);
    expect(MILESTONES.map(m => m.from)).toEqual(["2026-12-22", "2026-12-24", "2026-12-25", "2026-12-27", "2026-12-31", "2027-01-01", "2027-01-04", "2027-01-08", "2027-02-04"]);
    expect([...MILESTONES].sort((a, b) => a.from.localeCompare(b.from))).toEqual([...MILESTONES]);
  });
  it("extracts the milestone on each of its days, including both ends of a range", () => {
    for (const m of MILESTONES) for (const day of [m.from, m.to]) {
      expect(milestoneFor(day)).toMatchObject({ milestone: { id: m.id }, offset: 0 });
      expect(eraContextFor(day)[1]).toContain(`本日の節目`);
      expect(eraContextFor(day)[1]).toContain(m.title);
    }
    expect(milestoneFor("2027-01-02")?.milestone.id).toBe("new-year-2027");
  });
  it("points to a milestone within two days and to none on an ordinary day", () => {
    expect(milestoneFor("2026-12-20")).toMatchObject({ milestone: { id: "winter-solstice" }, offset: 2 });
    expect(milestoneFor("2027-02-06")).toMatchObject({ milestone: { id: "li-chun" }, offset: -2 });
    expect(eraContextFor("2027-02-02").join("\n")).toContain("2日後の節目");
    expect(milestoneFor("2027-01-20")).toBeNull();
    const ordinary = eraContextFor("2027-01-20");
    expect(ordinary[0]).toMatch(/六曜 .+ \/ 節気 小寒.+ \/ 月相 /);
    expect(ordinary.join("\n")).not.toContain("節目");
  });
  it("switches the eastern-calendar wording at Li Chun and drops the baseline outside its period", () => {
    expect(eraContextFor("2027-02-03").join("\n")).toContain(ERA_BASELINE.switchBefore);
    expect(eraContextFor("2027-02-04").join("\n")).toContain(ERA_BASELINE.switchAfter);
    for (const day of ["2027-02-03", "2027-06-10"]) {
      const text = eraContextFor(day).join("\n");
      for (const s of ["約165年ぶり", "冥王星・海王星・天王星", "丁未", "九紫火星", "火生土", "説文解字", "未辛抱"]) expect(text).toContain(s);
    }
    expect(eraContextFor("2026-11-30")).toEqual([calendarBasics("2026-11-30")]);
    expect(eraContextFor("2028-01-01")).toEqual([calendarBasics("2028-01-01")]);
  });
  it("finds an asked-about milestone on any day, in several languages", () => {
    expect(milestoneForQuestion("立春からは何が変わりますか")?.id).toBe("li-chun");
    expect(milestoneForQuestion("スーパームーンの日はどう過ごす？")?.id).toBe("supermoon");
    expect(milestoneForQuestion("2027年の運勢を教えてください")?.id).toBe("new-year-2027");
    expect(milestoneForQuestion("What does the Winter Solstice mean for me?")?.id).toBe("winter-solstice");
    expect(milestoneForQuestion("입춘 이후는 어떤가요")?.id).toBe("li-chun");
    expect(milestoneForQuestion("仕事の人間関係に迷っています")).toBeNull();
    const lines = eraContextFor("2027-01-20", "立春はどんな日ですか");
    expect(lines.join("\n")).toContain("質問で触れられた節目 2027-02-04 立春");
    expect(eraContextFor("2027-02-04", "立春").filter(l => l.includes("立春:")).length).toBe(1);
  });
  it("stays within five short lines on every day of the period", () => {
    for (let t = Date.parse("2026-12-01T00:00:00Z"); t <= Date.parse("2027-02-10T00:00:00Z"); t += 86400000) {
      const day = new Date(t).toISOString().slice(0, 10);
      const lines = eraContextFor(day, "2027年の運勢とスーパームーンと立春について");
      expect(lines.length).toBeLessThanOrEqual(5);
      expect(eraCalendarBlock(day, "立春").length).toBeLessThan(1100);
    }
    expect(eraContextFor("not-a-day")).toEqual([]);
    expect(eraCalendarBlock("not-a-day")).toBe("");
  });
  it("agrees with the app's existing calendar calculations", () => {
    expect(rokuyo(new Date("2026-12-27T03:00:00Z"))?.name).toBe("大安");
    expect(jst(solarBoundaries(2027).find(t => t.month === 2)!.date)).toBe("2027-02-04");
    expect(jst(A.SearchSunLongitude(270, new Date(Date.UTC(2026, 11, 1)), 40)!.date)).toBe("2026-12-22");
    expect(moonPhaseOf("2026-12-24").phase).toBe("満月の頃");
    expect(moonPhaseOf("2027-01-08").phase).toBe("新月の頃");
    expect(moonPhaseOf("2026-12-31").phase).toBe("下弦の頃");
    expect(jst(A.SearchMoonPhase(180, new Date(Date.UTC(2026, 11, 15)), 20)!.date)).toBe("2026-12-24");
    expect(jst(A.SearchMoonPhase(0, new Date(Date.UTC(2027, 0, 1)), 20)!.date)).toBe("2027-01-08");
    expect(calendarBasics("2026-12-27")).toContain("六曜 大安");
  });
  it("carries no guarantee, threat or meta wording", () => {
    const all = [...Object.values(ERA_BASELINE), ...MILESTONES.flatMap(m => [m.title, ...m.points])].join("\n");
    for (const banned of ["必ず", "絶対", "確実", "保証", "不幸", "災い", "参考値", "象徴として", "として描かれ"]) expect(all).not.toContain(banned);
    expect(eraCalendarBlock("2026-12-24")).toContain("never promise luck");
  });
});
