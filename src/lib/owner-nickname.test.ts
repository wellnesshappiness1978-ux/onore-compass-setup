import { describe, expect, it } from "vitest";
import { NICKNAME_MAX, normalizeNickname, ownerDisplayName, shownShareNames, withNicknameHidden } from "./owner-nickname";
import { privateShareText } from "./share-content";
import { consultationSections } from "./consultation-card";

const owner = { nameKanji: "天音　栞", nameRomaji: "AMANE SHIORI" };

describe("owner nickname", () => {
  it("is optional: owners without one keep their registered name", () => {
    expect(ownerDisplayName(owner, "")).toBe("天音　栞");
    expect(ownerDisplayName(owner, "   ")).toBe("天音　栞");
    expect(ownerDisplayName({ nameKanji: "", nameRomaji: "AMANE SHIORI" }, "")).toBe("AMANE SHIORI");
  });

  it("shows the nickname first once it is set", () => {
    expect(ownerDisplayName(owner, " しおりん ")).toBe("しおりん");
  });

  it("trims and limits the nickname to 40 characters", () => {
    expect(normalizeNickname("  しお　りん  ")).toBe("しお りん");
    expect(Array.from(normalizeNickname("あ".repeat(60)))).toHaveLength(NICKNAME_MAX);
  });

  it("hides the nickname on shared output while names are hidden, and shows it when opted in", () => {
    const names = withNicknameHidden(["天音　栞"], "しおりん");
    expect(privateShareText("しおりんの今日の流れ", names, false)).not.toContain("しおりん");
    expect(privateShareText("しおりんの今日の流れ", names, true)).toContain("しおりん");
    expect(consultationSections("しおりんさんへの答えです。", withNicknameHidden([], "しおりん"))[0]?.text).not.toContain("しおりん");
  });

  it("prints the nickname instead of the owner's registered name when names are shown", () => {
    expect(shownShareNames(["天音　栞", "AMANE SHIORI"], owner, "しおりん")).toEqual(["しおりん"]);
    expect(shownShareNames(["天音　栞", "山田　太郎"], owner, "しおりん")).toEqual(["しおりん", "山田　太郎"]);
    expect(shownShareNames(["天音　栞"], owner, "")).toEqual(["天音　栞"]);
    expect(shownShareNames(["山田　太郎"], owner, "しおりん")).toEqual(["山田　太郎"]);
  });

  it("does not add an empty, one-character or duplicate nickname to the hidden names", () => {
    expect(withNicknameHidden(["天音　栞"], "")).toEqual(["天音　栞"]);
    expect(withNicknameHidden(["天音　栞"], "栞")).toEqual(["天音　栞"]);
    expect(withNicknameHidden(["しおりん"], "しおりん")).toEqual(["しおりん"]);
  });
});
