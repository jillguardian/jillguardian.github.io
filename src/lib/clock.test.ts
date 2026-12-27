import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { describeDifference, offsetMinutes } from "./clock.ts";

const winterNoonUtc = new Date("2026-01-15T12:00:00Z");
const summerNoonUtc = new Date("2026-07-15T12:00:00Z");

describe("offsetMinutes", () => {
  it("is zero for UTC", () => {
    assert.equal(offsetMinutes("UTC", winterNoonUtc), 0);
  });

  it("is positive east of UTC", () => {
    assert.equal(offsetMinutes("Asia/Manila", winterNoonUtc), 8 * 60);
  });

  it("is negative west of UTC", () => {
    assert.equal(offsetMinutes("America/New_York", winterNoonUtc), -5 * 60);
  });

  it("handles a half-hour zone", () => {
    assert.equal(offsetMinutes("Asia/Kolkata", winterNoonUtc), 5.5 * 60);
  });

  it("follows daylight saving time", () => {
    assert.equal(offsetMinutes("Europe/London", winterNoonUtc), 0);
    assert.equal(offsetMinutes("Europe/London", summerNoonUtc), 60);
  });

  it("counts a zone that is already on the next day", () => {
    const lateEveningUtc = new Date("2026-12-31T20:00:00Z");
    assert.equal(offsetMinutes("Asia/Manila", lateEveningUtc), 8 * 60);
  });

  it("counts a zone that is still on the previous day", () => {
    const earlyMorningUtc = new Date("2026-01-01T02:00:00Z");
    assert.equal(offsetMinutes("America/New_York", earlyMorningUtc), -5 * 60);
  });
});

describe("describeDifference", () => {
  it("says nothing for the same zone", () => {
    assert.equal(describeDifference(0), "");
  });

  it("says ahead for a positive difference", () => {
    assert.equal(describeDifference(8 * 60), "I'm 8 hours ahead of you.");
  });

  it("says behind for a negative difference", () => {
    assert.equal(describeDifference(-5 * 60), "I'm 5 hours behind you.");
  });

  it("uses the singular for one hour", () => {
    assert.equal(describeDifference(60), "I'm 1 hour ahead of you.");
    assert.equal(describeDifference(-60), "I'm 1 hour behind you.");
  });

  it("shows a half-hour difference as a decimal", () => {
    assert.equal(describeDifference(330), "I'm 5.5 hours ahead of you.");
  });

  it("uses the plural for a fraction of an hour", () => {
    assert.equal(describeDifference(30), "I'm 0.5 hours ahead of you.");
  });
});

describe("the difference between two zones", () => {
  it("is the visitor's offset subtracted from mine", () => {
    const difference =
      offsetMinutes("Asia/Manila", winterNoonUtc) -
      offsetMinutes("America/New_York", winterNoonUtc);
    assert.equal(describeDifference(difference), "I'm 13 hours ahead of you.");
  });

  it("changes when the visitor's zone changes daylight saving", () => {
    const difference =
      offsetMinutes("Asia/Manila", summerNoonUtc) -
      offsetMinutes("America/New_York", summerNoonUtc);
    assert.equal(describeDifference(difference), "I'm 12 hours ahead of you.");
  });
});
