import { describe, expect, it } from "vitest";
import { studyCopy, studyShelves } from "./agolmen-study";
import { languages } from "./translations";
import { OFFICIAL_LINE_URL, officialSocialLinks } from "./official-links";
import { supportDeliveryCopy } from "./support-delivery";

const languageCodes = languages.map(language => language.code);
const items = studyShelves.flatMap(shelf => shelf.items);

describe("Agolmen study staged disclosure", () => {
  it("keeps all six volumes in their required shelf order", () => {
    expect(studyShelves.map(shelf => shelf.items.map(item => item.id))).toEqual([
      ["conohana", "melaleuca", "wellness-world"],
      ["sakura-kyosai"],
      ["mwr", "incruise"],
    ]);
  });

  it("provides complete nonempty seven-language copy and volume data", () => {
    for (const language of languageCodes) {
      expect(studyCopy[language].volumes).toHaveLength(6);
      expect(studyCopy[language].intro.length).toBeGreaterThan(40);
      expect(studyCopy[language].details.length).toBeGreaterThan(0);
      expect(studyCopy[language].door.length).toBeGreaterThan(0);
      expect(studyCopy[language].video.length).toBeGreaterThan(0);
      expect(studyCopy[language].videoNote.length).toBeGreaterThan(0);
      expect(supportDeliveryCopy[language].line.length).toBeGreaterThan(0);
      expect(supportDeliveryCopy[language].lineAction.length).toBeGreaterThan(0);
      for (const item of items) {
        for (const value of [item.name[language], item.title[language], item.reason[language], item.philosophy[language]]) {
          expect(value.length).toBeGreaterThan(0);
        }
      }
    }
  });

  it("keeps company and product names out of the Japanese list titles", () => {
    const listTitles = items.map(item => item.title.ja).join(" ");
    for (const hidden of ["conohana", "メラルーカ", "Melaleuca", "Wellness World", "さくら労働組合", "がん共済", "MWR", "inCruises", "インクルーズ", "WATATSUMI", "Hana plus", "Travel Advantage"]) {
      expect(listTitles).not.toContain(hidden);
    }
  });

  it("uses the confirmed official and purchase destinations", () => {
    expect(OFFICIAL_LINE_URL).toBe("https://lin.ee/v93LcWh");
    expect(officialSocialLinks.find(link => link.id === "line")?.url).toBe(OFFICIAL_LINE_URL);
    expect(items[0]?.purchaseUrl).toBe("https://cloudnetservice.com/CJ7RX/conohana/WEB/RegistNewCust/Index/?openExternalBrowser=1&parakey=jb3lKoaMivOuF4O2KAWX");
    expect(items.slice(1).every(item => item.purchaseUrl === undefined)).toBe(true);
    expect(items.map(item => item.officialUrl)).toEqual([
      "https://conohana.net/", "https://jp.melaleuca.com/", "https://wellnessworld.co.jp/",
      "https://sakura-union.org/", "https://www.mwrlife.com/", "https://www.incruises.com/",
    ]);
  });

  it("adds the annotated somatid video only to the first volume", () => {
    expect(items[0]?.videoUrl).toBe("https://youtube.com/@conohana.attender2027");
    expect(items.slice(1).every(item => item.videoUrl === undefined)).toBe(true);
    expect(studyCopy.ja.video).toBe("ソマチット解説動画を見る（YouTube） ↗");
    expect(studyCopy.ja.videoNote).toBe("※本映像は研究史・背景を紹介する資料であり、特定製品の医療的効能・効果を示すものではありません。");
  });

  it("uses mutual-aid terminology and inserts each organization into its guidance note", () => {
    expect(JSON.stringify(studyShelves)).not.toContain("がん保険");
    expect(items[3]?.philosophy.ja).not.toContain("さくら労働組合");
    expect(items[5]?.philosophy.ja).not.toContain("inCruises");
    for (const item of items.slice(1)) expect(studyCopy.ja.memberNote(item.name.ja)).toContain(item.name.ja);
  });
});
