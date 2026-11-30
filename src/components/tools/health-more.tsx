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
import { fmtDate, parseISODate } from "@/lib/datetime";
import { fmtNum, num } from "@/lib/format";
import { useToolState } from "@/hooks/use-tool-state";
import { ToolShareBar } from "@/components/site/tool-share-bar";

/* ================================================================== */
/* 1. Sleep Cycle Calculator                                           */
/* ================================================================== */

function formatClock(totalMinutes: number): string {
  const m = ((totalMinutes % 1440) + 1440) % 1440;
  const h24 = Math.floor(m / 60);
  const min = m % 60;
  const ampm = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 || 12;
  return `${h12}:${String(min).padStart(2, "0")} ${ampm}`;
}

export function SleepCycleCalculator() {
  const [params, setParams] = useToolState({
    mode: "wake",
    time: "07:00",
    fallAsleepMins: "15",
  });

  const [hh, mm] = params.time.split(":").map((x) => Number(x) || 0);
  const baseMins = hh * 60 + mm;
  const latency = Math.max(0, Math.min(60, num(params.fallAsleepMins)));

  const cycles = [6, 5, 4, 3].map((c) => {
    const sleepMins = c * 90;
    const target =
      params.mode === "wake"
        ? baseMins - sleepMins - latency
        : baseMins + sleepMins + latency;
    return {
      cycles: c,
      hours: (c * 90) / 60,
      clock: formatClock(target),
    };
  });

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <SelectField
            label="I want to calculate"
            value={params.mode}
            onChange={(v) => setParams({ mode: v })}
            options={[
              { value: "wake", label: "Bedtime (given my wake-up time)" },
              { value: "sleep", label: "Wake-up time (given my bedtime)" },
            ]}
          />
          <FieldGrid>
            <TextField
              label={params.mode === "wake" ? "Wake-up time (HH:MM)" : "Bedtime (HH:MM)"}
              value={params.time}
              onChange={(v) => setParams({ time: v })}
              type="time"
            />
            <NumberField
              label="Minutes to fall asleep"
              value={params.fallAsleepMins}
              onChange={(v) => setParams({ fallAsleepMins: v })}
              min={0}
            />
          </FieldGrid>
          <ToolShareBar />
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero
            label={params.mode === "wake" ? "Recommended bedtime (5 cycles)" : "Recommended wake-up (5 cycles)"}
            value={cycles[1].clock}
            sub="7.5 hours of sleep (five 90-minute cycles)"
          />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            {cycles.map((c) => (
              <StatRow
                key={c.cycles}
                label={`${c.cycles} cycles (${fmtNum(c.hours, 1)} hrs)`}
                value={c.clock}
              />
            ))}
          </div>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 2. Macro Calculator                                                 */
/* ================================================================== */

const MACRO_SPLITS: Record<string, { label: string; p: number; c: number; f: number }> = {
  balanced: { label: "Balanced (30% P / 40% C / 30% F)", p: 0.3, c: 0.4, f: 0.3 },
  "high-protein": { label: "High Protein (40% P / 35% C / 25% F)", p: 0.4, c: 0.35, f: 0.25 },
  "low-carb": { label: "Low Carb (35% P / 20% C / 45% F)", p: 0.35, c: 0.2, f: 0.45 },
  keto: { label: "Keto (25% P / 5% C / 70% F)", p: 0.25, c: 0.05, f: 0.7 },
};

export function MacroCalculator() {
  const [params, setParams] = useToolState({
    calories: "2200",
    split: "balanced",
  });

  const kcal = Math.max(500, num(params.calories));
  const split = MACRO_SPLITS[params.split] ?? MACRO_SPLITS.balanced;
  const proteinG = Math.round((kcal * split.p) / 4);
  const carbsG = Math.round((kcal * split.c) / 4);
  const fatG = Math.round((kcal * split.f) / 9);

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <NumberField
              label="Daily calorie target (kcal)"
              value={params.calories}
              onChange={(v) => setParams({ calories: v })}
              min={500}
              step={50}
            />
            <SelectField
              label="Macro split"
              value={params.split}
              onChange={(v) => setParams({ split: v })}
              options={Object.entries(MACRO_SPLITS).map(([value, s]) => ({
                value,
                label: s.label,
              }))}
            />
          </FieldGrid>
          <ToolShareBar />
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero
            label="Daily protein target"
            value={`${proteinG} g / day`}
            sub={`${carbsG} g carbs • ${fatG} g fat`}
          />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="Protein (4 kcal/g)" value={`${proteinG} g (${Math.round(split.p * 100)}%)`} />
            <StatRow label="Carbohydrates (4 kcal/g)" value={`${carbsG} g (${Math.round(split.c * 100)}%)`} />
            <StatRow label="Fat (9 kcal/g)" value={`${fatG} g (${Math.round(split.f * 100)}%)`} />
          </div>
          <Verdict tone="neutral"><strong>"General nutrition estimate"</strong> — "For general fitness planning only — not medical or dietary advice."</Verdict>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 3. Water Intake Calculator                                          */
/* ================================================================== */

export function WaterIntakeCalculator() {
  const [params, setParams] = useToolState({
    units: "metric",
    weight: "70",
    exerciseMins: "30",
  });

  const metric = params.units === "metric";
  const kg = metric ? Math.max(0, num(params.weight)) : Math.max(0, num(params.weight)) / 2.20462;
  const exMins = Math.max(0, num(params.exerciseMins));
  const liters = kg * 0.033 + (exMins / 30) * 0.35;
  const oz = liters * 33.814;
  const cups = liters / 0.25;

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <SelectField
              label="Units"
              value={params.units}
              onChange={(v) => setParams({ units: v })}
              options={[
                { value: "metric", label: "Metric (kg, liters)" },
                { value: "imperial", label: "Imperial (lb, oz)" },
              ]}
            />
            <NumberField
              label={metric ? "Body weight (kg)" : "Body weight (lb)"}
              value={params.weight}
              onChange={(v) => setParams({ weight: v })}
              min={1}
            />
            <NumberField
              label="Daily exercise (minutes)"
              value={params.exerciseMins}
              onChange={(v) => setParams({ exerciseMins: v })}
              min={0}
            />
          </FieldGrid>
          <ToolShareBar />
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero
            label="Estimated daily water intake"
            value={metric ? `${fmtNum(liters, 1)} L / day` : `${Math.round(oz)} oz / day`}
            sub={`About ${fmtNum(cups, 1)} glasses (250 ml each)`}
          />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="Liters" value={`${fmtNum(liters, 2)} L`} />
            <StatRow label="Fluid ounces" value={`${Math.round(oz)} fl oz`} />
            <StatRow label="250 ml glasses" value={fmtNum(cups, 1)} />
          </div>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 4. Ovulation Calculator                                             */
/* ================================================================== */

export function OvulationCalculator() {
  const [params, setParams] = useToolState({
    lmp: "2026-11-01",
    cycleLength: "28",
  });

  const lmpDate = parseISODate(params.lmp) ?? new Date();
  const cycle = Math.max(21, Math.min(40, Math.round(num(params.cycleLength) || 28)));
  const ovulationOffset = cycle - 14;

  const addDays = (d: Date, days: number) => {
    const next = new Date(d);
    next.setDate(next.getDate() + days);
    return next;
  };

  const ovulationDate = addDays(lmpDate, ovulationOffset);
  const fertileStart = addDays(ovulationDate, -5);
  const fertileEnd = addDays(ovulationDate, 1);
  const nextPeriod = addDays(lmpDate, cycle);

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <TextField
              label="First day of last period"
              value={params.lmp}
              onChange={(v) => setParams({ lmp: v })}
              type="date"
            />
            <NumberField
              label="Average cycle length (days)"
              value={params.cycleLength}
              onChange={(v) => setParams({ cycleLength: v })}
              min={21}
            />
          </FieldGrid>
          <ToolShareBar />
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero
            label="Estimated ovulation date"
            value={fmtDate(ovulationDate)}
            sub={`Fertile window: ${fmtDate(fertileStart)} – ${fmtDate(fertileEnd)}`}
          />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="Fertile window starts" value={fmtDate(fertileStart)} />
            <StatRow label="Estimated ovulation" value={fmtDate(ovulationDate)} />
            <StatRow label="Next expected period" value={fmtDate(nextPeriod)} />
          </div>
          <Verdict tone="neutral"><strong>"Cycle estimate only"</strong> — "Assumes a 14-day luteal phase. Not intended as contraception or medical advice."</Verdict>
        </div>
      }
    />
  );
}
