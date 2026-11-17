import { describe, expect, it } from "vitest";
import { SCHEDULE, getIsOpen } from "@/components/AnnouncementBar";

// Dagindex: 0 = zondag t/m 6 = zaterdag
const DAY = { zo: 0, ma: 1, di: 2, wo: 3, do: 4, vr: 5, za: 6 } as const;

const minutes = (h: number, m: number) => h * 60 + m;

describe("openingstijden", () => {
  it("doordeweeks gesloten om 17:00", () => {
    for (const day of [DAY.ma, DAY.di, DAY.wo, DAY.do, DAY.vr]) {
      expect(SCHEDULE[day]?.close).toBe(minutes(17, 0));
      expect(SCHEDULE[day]?.open).toBe(minutes(9, 0));
    }
  });

  it("zaterdag blijft 10:00 - 17:00", () => {
    expect(SCHEDULE[DAY.za]?.open).toBe(minutes(10, 0));
    expect(SCHEDULE[DAY.za]?.close).toBe(minutes(17, 0));
  });

  it("zondag alleen op afspraak, 10:00 - 17:00", () => {
    expect(SCHEDULE[DAY.zo]?.open).toBe(minutes(10, 0));
    expect(SCHEDULE[DAY.zo]?.close).toBe(minutes(17, 0));
    expect(SCHEDULE[DAY.zo]?.appointmentOnly).toBe(true);
  });

  it("zondag toont geen openingstijd, alleen 'op afspraak'", () => {
    // Zondag 22 november 2026 binnen de boekbare uren
    const zondag = new Date(2026, 10, 22, 12, 0);
    const status = getIsOpen(zondag);

    expect(status.isOpen).toBe(true);
    expect(status.label.toLowerCase()).toContain("op afspraak");
    expect(status.label).not.toMatch(/\d{1,2}:\d{2}/);
  });

  it("zondag buiten de boekbare uren is gesloten", () => {
    const zondagNacht = new Date(2026, 10, 22, 0, 5);
    const status = getIsOpen(zondagNacht);

    expect(status.isOpen).toBe(false);
    expect(status.label).toBe("Gesloten");
  });
});
