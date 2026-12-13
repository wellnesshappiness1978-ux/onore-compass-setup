import { describe, expect, it } from "vitest";
import type { Language } from "./translations";
import { biorhythmListedMembers, todayBiorhythmLabels, type BiorhythmSubject } from "./today-biorhythm-copy";

const languages: Language[] = ["ja", "en", "zh-CN", "zh-TW", "ko", "es", "fr"];
const self: BiorhythmSubject = { kind: "self", label: "" };
const member: BiorhythmSubject = { kind: "member", label: "太郎" };
const group: BiorhythmSubject = { kind: "group", label: "ベスト夫婦" };

describe("Today biorhythm subject presentation", () => {
  it("uses personal-only Japanese headings for the owner", () => {
    const labels = todayBiorhythmLabels("ja", self);
    expect(labels.biorhythm).toBe("あなたのバイオリズム");
    expect(labels.roadmap).toBe("あなたの年間ロードマップとバイオリズム");
    expect(`${labels.biorhythm}${labels.roadmap}`).not.toContain("ファミリー");
  });

  it("names one selected member without adding family wording", () => {
    const labels = todayBiorhythmLabels("ja", member);
    expect(labels.biorhythm).toBe("太郎さんのバイオリズム");
    expect(labels.roadmap).toBe("太郎さんの年間ロードマップとバイオリズム");
    expect(`${labels.biorhythm}${labels.roadmap}`).not.toContain("ファミリー");
  });

  it("uses group-only Japanese headings without personal wording", () => {
    const labels = todayBiorhythmLabels("ja", group);
    expect(labels.biorhythm).toBe("ベスト夫婦のバイオリズム");
    expect(labels.roadmap).toBe("ベスト夫婦の年間ロードマップとバイオリズム");
    expect(labels.membersToday).toBe("ベスト夫婦の今日のバイオリズム（各メンバー一覧）");
    expect(`${labels.biorhythm}${labels.roadmap}${labels.membersToday}`).not.toContain("個人");
  });

  it("lists only the selected group's members and none for personal subjects", () => {
    const selected = [{ id: "owner" }, { id: "member-1" }];
    expect(biorhythmListedMembers(self, selected)).toEqual([]);
    expect(biorhythmListedMembers(member, selected)).toEqual([]);
    expect(biorhythmListedMembers(group, selected)).toEqual(selected);
  });

  it("provides complete subject headings and member-list copy in all seven languages", () => {
    for (const language of languages) {
      for (const subject of [self, member, group]) {
        const labels = todayBiorhythmLabels(language, subject);
        for (const value of Object.values(labels)) {
          expect(value.trim().length).toBeGreaterThan(0);
        }
        expect(labels.biorhythm).not.toContain("Personal & family");
      }
    }
  });
});
