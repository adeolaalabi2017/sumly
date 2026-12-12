import { describe, expect, test } from "bun:test";
import {
  clearRecentCalculations,
  getMostUsedSlugs,
  readRecentCalculations,
  recordRecentCalculation,
  recordToolUsage,
} from "@/lib/tool-history";

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
  };
}

describe("tool-history", () => {
  test("recordToolUsage and getMostUsedSlugs rank by frequency and respect exclusions", () => {
    const storage = createMemoryStorage();
    recordToolUsage("loan-mortgage-calculator", storage);
    recordToolUsage("roas-calculator", storage);
    recordToolUsage("roas-calculator", storage);
    recordToolUsage("vat-calculator", storage);
    recordToolUsage("vat-calculator", storage);
    recordToolUsage("vat-calculator", storage);

    expect(getMostUsedSlugs(3, [], storage)).toEqual([
      "vat-calculator",
      "roas-calculator",
      "loan-mortgage-calculator",
    ]);
    expect(getMostUsedSlugs(3, ["vat-calculator"], storage)).toEqual([
      "roas-calculator",
      "loan-mortgage-calculator",
    ]);
  });

  test("recordRecentCalculation stores parameterized URLs, collapses rapid edits, and caps at 6", () => {
    const storage = createMemoryStorage();

    // Ignored when there are no query params
    recordRecentCalculation("/finance/loan-mortgage-calculator", 1000, storage);
    expect(readRecentCalculations(storage)).toEqual([]);

    // Rapid edits on the same tool within 10s replace the top entry
    recordRecentCalculation("/finance/loan-mortgage-calculator?amount=300000", 1000, storage);
    recordRecentCalculation("/finance/loan-mortgage-calculator?amount=350000&rate=5.5", 5000, storage);
    expect(readRecentCalculations(storage)).toHaveLength(1);
    expect(readRecentCalculations(storage)[0]?.url).toBe(
      "/finance/loan-mortgage-calculator?amount=350000&rate=5.5"
    );
    expect(readRecentCalculations(storage)[0]?.summary).toBe("amount: 350000 · rate: 5.5");

    // Distinct calculations are prepended and capped at 6
    for (let i = 1; i <= 6; i++) {
      recordRecentCalculation(`/finance/vat-calculator?amount=${i * 100}`, 20_000 + i * 20_000, storage);
    }
    const recents = readRecentCalculations(storage);
    expect(recents).toHaveLength(6);
    expect(recents[0]?.url).toBe("/finance/vat-calculator?amount=600");

    clearRecentCalculations(storage);
    expect(readRecentCalculations(storage)).toEqual([]);
  });
});
