import { describe, expect, it } from "vitest";
import { matchBrowserLanguage, resolveLanguage } from "./language-preference";

describe("language preference", () => {
  it("prefers the URL parameter over the saved choice", () => {
    expect(resolveLanguage({ url: "en", stored: "ko", browser: ["ja"] })).toBe("en");
  });
  it("keeps the saved choice when no URL parameter is given", () => {
    expect(resolveLanguage({ url: null, stored: "es", browser: ["en-US"] })).toBe("es");
  });
  it("detects the browser language on first visit", () => {
    expect(resolveLanguage({ browser: ["ko-KR"] })).toBe("ko");
    expect(matchBrowserLanguage("zh-HK")).toBe("zh-TW");
    expect(matchBrowserLanguage("zh-SG")).toBe("zh-CN");
  });
  it("shows English for unsupported non-Japanese browsers and Japanese by default", () => {
    expect(resolveLanguage({ browser: ["de-DE"] })).toBe("en");
    expect(resolveLanguage({ browser: ["ja-JP"] })).toBe("ja");
    expect(resolveLanguage({})).toBe("ja");
  });
});
