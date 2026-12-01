"use client";

import * as React from "react";
import {
  CalcLayout,
  FieldGrid,
  NumberField,
  ResultHero,
  SelectField,
  StatRow,
  TextField,
  Verdict,
} from "./ui";
import { fmtNum, fmtUSD, num } from "@/lib/format";
import { useToolState } from "@/hooks/use-tool-state";
import { ToolShareBar } from "@/components/site/tool-share-bar";

/* ================================================================== */
/* 1. Jet Lag Planner                                                  */
/* ================================================================== */

export function JetLagPlanner() {
  const [params, setParams] = useToolState({
    zones: "6",
    direction: "east",
  });

  const zones = Math.max(1, Math.min(12, Math.round(num(params.zones) || 6)));
  const east = params.direction === "east";
  // Rule of thumb: ~1 day per time zone eastbound, ~0.67 days per time zone westbound
  const recoveryDays = east ? zones : Math.max(1, Math.round(zones * 0.67));

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <NumberField
              label="Time zones crossed (1–12)"
              value={params.zones}
              onChange={(v) => setParams({ zones: v })}
              min={1}
            />
            <SelectField
              label="Travel direction"
              value={params.direction}
              onChange={(v) => setParams({ direction: v })}
              options={[
                { value: "east", label: "Eastbound (harder)" },
                { value: "west", label: "Westbound (easier)" },
              ]}
            />
          </FieldGrid>
          <ToolShareBar />
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero
            label="Estimated adjustment time"
            value={`${recoveryDays} day${recoveryDays === 1 ? "" : "s"}`}
            sub={`${zones} time zones ${east ? "eastbound" : "westbound"}`}
          />
          <Verdict tone="neutral">
            <strong>{east ? "Seek morning light" : "Seek late-afternoon light"}</strong> —{" "}
            {east
              ? "Shift bedtime 30–60 min earlier for 2–3 days before departure."
              : "Stay awake until local evening on arrival day."}
          </Verdict>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 2. Group Expense Settler                                            */
/* ================================================================== */

export function GroupExpenseSplitter() {
  const [raw, setRaw] = React.useState("Alice: 120\nBob: 60\nCara: 30");

  const entries = React.useMemo(() => {
    return raw
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [name, amt] = line.split(":");
        return { name: (name ?? "Person").trim(), paid: Math.max(0, num(amt ?? "0")) };
      });
  }, [raw]);

  const total = entries.reduce((s, e) => s + e.paid, 0);
  const perPerson = entries.length > 0 ? total / entries.length : 0;

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium">Name: Amount paid (one per line)</label>
            <textarea
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              rows={5}
              className="w-full rounded-md border border-border bg-background p-3 font-mono text-sm"
            />
          </div>
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero
            label="Equal share per person"
            value={fmtUSD(perPerson)}
            sub={`Total group spend: ${fmtUSD(total)} across ${entries.length} people`}
          />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            {entries.map((e, i) => {
              const diff = e.paid - perPerson;
              return (
                <StatRow
                  key={`${e.name}-${i}`}
                  label={e.name}
                  value={diff >= 0 ? `Gets back ${fmtUSD(diff)}` : `Owes ${fmtUSD(Math.abs(diff))}`}
                />
              );
            })}
          </div>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 3. Shoe Size Converter                                              */
/* ================================================================== */

export function ShoeSizeConverter() {
  const [params, setParams] = useToolState({
    system: "us-m",
    size: "10",
  });

  const val = Math.max(1, num(params.size) || 10);
  // Convert to EU as pivot
  const eu =
    params.system === "eu"
      ? val
      : params.system === "us-m"
        ? val + 33
        : params.system === "us-w"
          ? val + 31.5
          : val + 33.5; // uk

  const usM = eu - 33;
  const usW = eu - 31.5;
  const uk = eu - 33.5;
  const cm = (eu - 2) * 0.667;

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <SelectField
              label="Input system"
              value={params.system}
              onChange={(v) => setParams({ system: v })}
              options={[
                { value: "us-m", label: "US Men's" },
                { value: "us-w", label: "US Women's" },
                { value: "uk", label: "UK" },
                { value: "eu", label: "EU" },
              ]}
            />
            <TextField label="Shoe size" value={params.size} onChange={(v) => setParams({ size: v })} />
          </FieldGrid>
          <ToolShareBar />
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero label="EU Size" value={fmtNum(eu, 1)} sub={`Foot length ~${fmtNum(cm, 1)} cm`} />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="US Men's" value={fmtNum(usM, 1)} />
            <StatRow label="US Women's" value={fmtNum(usW, 1)} />
            <StatRow label="UK" value={fmtNum(uk, 1)} />
            <StatRow label="Foot length" value={`${fmtNum(cm, 1)} cm`} />
          </div>
        </div>
      }
    />
  );
}
