import { describe, expect, it } from "vitest";
import { loader, meta } from "../../routes/not-found";

describe("not-found route", () => {
  it("return title page", () => {
    expect(meta()).toContainEqual({ title: "Page introuvable - JBank" });
  });

  it("return HTTP 404", () => {
    expect(loader().init?.status).toBe(404);
  });
});
