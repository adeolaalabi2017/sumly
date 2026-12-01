"use client";

import * as React from "react";
import { Copy, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CalcLayout,
  FieldGrid,
  NumberField,
  ResultHero,
  SelectField,
  StatRow,
  TextField,
  downloadText,
} from "./ui";
import { fmtNum, fmtUSD, num } from "@/lib/format";
import { useToolState } from "@/hooks/use-tool-state";
import { ToolShareBar } from "@/components/site/tool-share-bar";

/* ================================================================== */
/* 1. NDA Generator                                                    */
/* ================================================================== */

export function NdaGenerator() {
  const [partyA, setPartyA] = React.useState("Acme Corp");
  const [partyB, setPartyB] = React.useState("Jane Doe");
  const [type, setType] = React.useState("mutual");
  const [termYears, setTermYears] = React.useState("2");
  const [jurisdiction, setJurisdiction] = React.useState("Delaware, USA");

  const doc = [
    `${type === "mutual" ? "MUTUAL" : "ONE-WAY"} NON-DISCLOSURE AGREEMENT`,
    "",
    `Effective Date: ${new Date().toISOString().slice(0, 10)}`,
    `Between: ${partyA} ("Disclosing Party") and ${partyB} ("Receiving Party")`,
    "",
    "1. Confidential Information",
    `All non-public business, technical, or financial information shared${type === "mutual" ? " between the parties" : ` by ${partyA}`} in connection with evaluating a potential business relationship.`,
    "",
    "2. Obligations",
    "The Receiving Party shall keep Confidential Information strictly confidential and use it solely for evaluating the relationship.",
    "",
    "3. Term",
    `This Agreement remains in effect for ${termYears} year(s) from the Effective Date.`,
    "",
    "4. Governing Law",
    `This Agreement is governed by the laws of ${jurisdiction}.`,
    "",
    `Signed: ______________________ (${partyA})`,
    `Signed: ______________________ (${partyB})`,
  ].join("\n");

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <SelectField
            label="NDA Type"
            value={type}
            onChange={setType}
            options={[
              { value: "mutual", label: "Mutual (two-way)" },
              { value: "one-way", label: "One-way (unilateral)" },
            ]}
          />
          <FieldGrid>
            <TextField label="Party A" value={partyA} onChange={setPartyA} />
            <TextField label="Party B" value={partyB} onChange={setPartyB} />
            <NumberField label="Term (years)" value={termYears} onChange={setTermYears} min={1} />
            <TextField label="Governing law" value={jurisdiction} onChange={setJurisdiction} />
          </FieldGrid>
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => navigator.clipboard.writeText(doc)} className="flex-1">
              <Copy className="mr-2 h-4 w-4" /> Copy
            </Button>
            <Button type="button" onClick={() => downloadText("nda-agreement.txt", doc)} className="flex-1">
              <Download className="mr-2 h-4 w-4" /> Download TXT
            </Button>
          </div>
        </div>
      }
      results={
        <pre className="rounded-lg border border-border bg-muted/50 p-4 text-xs font-mono whitespace-pre-wrap">
          {doc}
        </pre>
      }
    />
  );
}

/* ================================================================== */
/* 2. Privacy Policy Generator                                         */
/* ================================================================== */

export function PrivacyPolicyGenerator() {
  const [siteName, setSiteName] = React.useState("Sumly");
  const [siteUrl, setSiteUrl] = React.useState("https://sumly.cc");
  const [email, setEmail] = React.useState("privacy@sumly.cc");
  const [analytics, setAnalytics] = React.useState("yes");

  const policy = [
    `Privacy Policy for ${siteName}`,
    `Last updated: ${new Date().toISOString().slice(0, 10)}`,
    "",
    `This Privacy Policy describes how ${siteName} (${siteUrl}) handles information when you visit our website.`,
    "",
    "1. Information We Collect",
    analytics === "yes"
      ? "We may collect anonymous usage metrics (page views, device type, and browser) to improve site performance."
      : "We do not use third-party analytics tracking cookies.",
    "",
    "2. Cookies & Advertising",
    "Third-party ad partners may use cookies to serve relevant ads based on prior visits.",
    "",
    "3. Contact",
    `If you have questions about this policy, contact us at ${email}.`,
  ].join("\n");

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <TextField label="Website / App name" value={siteName} onChange={setSiteName} />
            <TextField label="Website URL" value={siteUrl} onChange={setSiteUrl} />
            <TextField label="Contact email" value={email} onChange={setEmail} />
            <SelectField
              label="Uses analytics?"
              value={analytics}
              onChange={setAnalytics}
              options={[
                { value: "yes", label: "Yes (anonymous metrics)" },
                { value: "no", label: "No analytics" },
              ]}
            />
          </FieldGrid>
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => navigator.clipboard.writeText(policy)} className="flex-1">
              <Copy className="mr-2 h-4 w-4" /> Copy
            </Button>
            <Button type="button" onClick={() => downloadText("privacy-policy.txt", policy)} className="flex-1">
              <Download className="mr-2 h-4 w-4" /> Download TXT
            </Button>
          </div>
        </div>
      }
      results={
        <pre className="rounded-lg border border-border bg-muted/50 p-4 text-xs font-mono whitespace-pre-wrap">
          {policy}
        </pre>
      }
    />
  );
}

/* ================================================================== */
/* 3. Overtime Calculator                                              */
/* ================================================================== */

export function OvertimeCalculator() {
  const [params, setParams] = useToolState({
    hourlyRate: "28",
    regularHours: "40",
    otHours: "6",
    otMultiplier: "1.5",
  });

  const rate = Math.max(0, num(params.hourlyRate));
  const regHrs = Math.max(0, num(params.regularHours));
  const otHrs = Math.max(0, num(params.otHours));
  const mult = Math.max(1, num(params.otMultiplier));

  const regPay = rate * regHrs;
  const otPay = rate * mult * otHrs;
  const totalPay = regPay + otPay;

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <NumberField label="Hourly rate" value={params.hourlyRate} onChange={(v) => setParams({ hourlyRate: v })} min={0} />
            <NumberField label="Regular hours" value={params.regularHours} onChange={(v) => setParams({ regularHours: v })} min={0} />
            <NumberField label="Overtime hours" value={params.otHours} onChange={(v) => setParams({ otHours: v })} min={0} />
            <SelectField
              label="Overtime multiplier"
              value={params.otMultiplier}
              onChange={(v) => setParams({ otMultiplier: v })}
              options={[
                { value: "1.5", label: "1.5× (Time and a half)" },
                { value: "2", label: "2.0× (Double time)" },
              ]}
            />
          </FieldGrid>
          <ToolShareBar />
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero label="Total gross pay" value={fmtUSD(totalPay)} sub={`${regHrs + otHrs} total hours worked`} />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="Regular pay" value={fmtUSD(regPay)} />
            <StatRow label={`Overtime pay (${mult}×)`} value={fmtUSD(otPay)} />
            <StatRow label="Effective hourly rate" value={fmtUSD(regHrs + otHrs > 0 ? totalPay / (regHrs + otHrs) : 0)} />
          </div>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 4. PTO Accrual Calculator                                           */
/* ================================================================== */

export function PtoAccrualCalculator() {
  const [params, setParams] = useToolState({
    annualDays: "15",
    hoursPerDay: "8",
    payPeriodsPerYear: "24",
    monthsWorked: "6",
  });

  const annualHours = Math.max(0, num(params.annualDays)) * Math.max(1, num(params.hoursPerDay));
  const periods = Math.max(1, num(params.payPeriodsPerYear));
  const perPeriod = annualHours / periods;
  const accruedHours = (annualHours / 12) * Math.max(0, num(params.monthsWorked));
  const accruedDays = accruedHours / Math.max(1, num(params.hoursPerDay));

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <NumberField label="Annual PTO allowance (days)" value={params.annualDays} onChange={(v) => setParams({ annualDays: v })} min={0} />
            <NumberField label="Hours per workday" value={params.hoursPerDay} onChange={(v) => setParams({ hoursPerDay: v })} min={1} />
            <SelectField
              label="Pay schedule"
              value={params.payPeriodsPerYear}
              onChange={(v) => setParams({ payPeriodsPerYear: v })}
              options={[
                { value: "12", label: "Monthly (12/yr)" },
                { value: "24", label: "Semi-monthly (24/yr)" },
                { value: "26", label: "Bi-weekly (26/yr)" },
                { value: "52", label: "Weekly (52/yr)" },
              ]}
            />
            <NumberField label="Months worked" value={params.monthsWorked} onChange={(v) => setParams({ monthsWorked: v })} min={0} />
          </FieldGrid>
          <ToolShareBar />
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero
            label="PTO accrued so far"
            value={`${fmtNum(accruedHours, 1)} hrs`}
            sub={`${fmtNum(accruedDays, 1)} workdays`}
          />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="Hours accrued per pay period" value={`${fmtNum(perPeriod, 2)} hrs`} />
            <StatRow label="Annual PTO total" value={`${fmtNum(annualHours, 0)} hrs`} />
          </div>
        </div>
      }
    />
  );
}
