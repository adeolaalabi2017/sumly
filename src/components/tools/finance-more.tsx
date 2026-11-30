"use client";

import * as React from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CalcLayout,
  FieldGrid,
  NumberField,
  ResultHero,
  SelectField,
  StatRow,
  TextField,
  Verdict,
  downloadBlob,
} from "./ui";
import { fmtNum, fmtPct, fmtUSD, num } from "@/lib/format";
import { useToolState } from "@/hooks/use-tool-state";
import { ToolShareBar } from "@/components/site/tool-share-bar";

/* ================================================================== */
/* 1. Auto Loan Calculator                                             */
/* ================================================================== */

export function AutoLoanCalculator() {
  const [params, setParams] = useToolState({
    price: "32000",
    down: "5000",
    tradeIn: "0",
    rate: "6.5",
    months: "60",
    taxPct: "7",
  });

  const vehiclePrice = Math.max(0, num(params.price));
  const down = Math.max(0, num(params.down));
  const tradeIn = Math.max(0, num(params.tradeIn));
  const tax = Math.max(0, vehiclePrice - tradeIn) * (Math.max(0, num(params.taxPct)) / 100);
  const principal = Math.max(0, vehiclePrice + tax - down - tradeIn);
  const n = Math.max(1, Math.round(num(params.months)));
  const r = Math.max(0, num(params.rate)) / 100 / 12;

  const monthly =
    r === 0 ? principal / n : (principal * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
  const totalPaid = monthly * n;
  const totalInterest = Math.max(0, totalPaid - principal);

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <NumberField
              label="Vehicle price"
              value={params.price}
              onChange={(v) => setParams({ price: v })}
              min={0}
            />
            <NumberField
              label="Down payment"
              value={params.down}
              onChange={(v) => setParams({ down: v })}
              min={0}
            />
            <NumberField
              label="Trade-in value"
              value={params.tradeIn}
              onChange={(v) => setParams({ tradeIn: v })}
              min={0}
            />
            <NumberField
              label="Interest rate (APR %)"
              value={params.rate}
              onChange={(v) => setParams({ rate: v })}
              min={0}
              step={0.1}
            />
            <SelectField
              label="Loan term"
              value={params.months}
              onChange={(v) => setParams({ months: v })}
              options={[
                { value: "36", label: "36 months (3 yrs)" },
                { value: "48", label: "48 months (4 yrs)" },
                { value: "60", label: "60 months (5 yrs)" },
                { value: "72", label: "72 months (6 yrs)" },
                { value: "84", label: "84 months (7 yrs)" },
              ]}
            />
            <NumberField
              label="Sales tax (%)"
              value={params.taxPct}
              onChange={(v) => setParams({ taxPct: v })}
              min={0}
              step={0.25}
            />
          </FieldGrid>
          <ToolShareBar />
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero
            label="Estimated monthly payment"
            value={fmtUSD(monthly)}
            sub={`For ${n} months at ${fmtPct(num(params.rate))}`}
          />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="Loan principal" value={fmtUSD(principal)} />
            <StatRow label="Sales tax" value={fmtUSD(tax)} />
            <StatRow label="Total interest" value={fmtUSD(totalInterest)} />
            <StatRow label="Total loan cost" value={fmtUSD(totalPaid)} />
          </div>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 2. Rent vs. Buy Calculator                                          */
/* ================================================================== */

export function RentVsBuyCalculator() {
  const [params, setParams] = useToolState({
    homePrice: "400000",
    downPct: "20",
    mortgageRate: "6.5",
    monthlyRent: "2200",
    rentGrowth: "3",
    homeGrowth: "3.5",
    years: "7",
  });

  const price = Math.max(0, num(params.homePrice));
  const down = price * (Math.min(100, Math.max(0, num(params.downPct))) / 100);
  const loan = price - down;
  const r = Math.max(0, num(params.mortgageRate)) / 100 / 12;
  const n = 360;
  const monthlyMortgage =
    r === 0 ? loan / n : (loan * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);

  const horizon = Math.max(1, Math.min(30, Math.round(num(params.years))));
  const rentG = num(params.rentGrowth) / 100;
  const homeG = num(params.homeGrowth) / 100;

  let totalRent = 0;
  let curRent = Math.max(0, num(params.monthlyRent));
  for (let y = 0; y < horizon; y++) {
    totalRent += curRent * 12;
    curRent *= 1 + rentG;
  }

  // Approximate remaining balance after `horizon` years + 1.5% annual tax/maint
  const monthsElapsed = horizon * 12;
  const remainingBalance =
    r === 0
      ? Math.max(0, loan - (loan / n) * monthsElapsed)
      : loan * ((Math.pow(1 + r, n) - Math.pow(1 + r, monthsElapsed)) / (Math.pow(1 + r, n) - 1));
  const futureHomeValue = price * Math.pow(1 + homeG, horizon);
  const sellingCosts = futureHomeValue * 0.06;
  const equity = futureHomeValue - remainingBalance - sellingCosts;
  const ownershipCashOut = down + monthlyMortgage * monthsElapsed + price * 0.015 * horizon;
  const netBuyCost = ownershipCashOut - equity;
  const diff = totalRent - netBuyCost;

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <NumberField
              label="Home price"
              value={params.homePrice}
              onChange={(v) => setParams({ homePrice: v })}
              min={0}
            />
            <NumberField
              label="Down payment (%)"
              value={params.downPct}
              onChange={(v) => setParams({ downPct: v })}
              min={0}
            />
            <NumberField
              label="Mortgage rate (%)"
              value={params.mortgageRate}
              onChange={(v) => setParams({ mortgageRate: v })}
              min={0}
              step={0.1}
            />
            <NumberField
              label="Monthly rent"
              value={params.monthlyRent}
              onChange={(v) => setParams({ monthlyRent: v })}
              min={0}
            />
            <NumberField
              label="Annual rent growth (%)"
              value={params.rentGrowth}
              onChange={(v) => setParams({ rentGrowth: v })}
              step={0.5}
            />
            <NumberField
              label="Home appreciation (%)"
              value={params.homeGrowth}
              onChange={(v) => setParams({ homeGrowth: v })}
              step={0.5}
            />
            <NumberField
              label="Years you plan to stay"
              value={params.years}
              onChange={(v) => setParams({ years: v })}
              min={1}
            />
          </FieldGrid>
          <ToolShareBar />
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero
            label={`Over ${horizon} years, ${diff >= 0 ? "buying" : "renting"} wins by`}
            value={fmtUSD(Math.abs(diff))}
            sub="Net cost after estimated home equity & 6% selling costs"
          />
          <Verdict tone={diff >= 0 ? "good" : "warn"}><strong>{diff >= 0 ? "Buying is cheaper on this horizon" : "Renting is cheaper on this horizon"}</strong> — "Includes 1.5%/yr estimated property tax & maintenance for buying, and annual rent compounding."</Verdict>
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="Net cost of buying" value={fmtUSD(netBuyCost)} />
            <StatRow label="Total rent paid" value={fmtUSD(totalRent)} />
            <StatRow label="Projected home value" value={fmtUSD(futureHomeValue)} />
            <StatRow label="Est. monthly mortgage (P&I)" value={fmtUSD(monthlyMortgage)} />
          </div>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 3. FIRE Calculator                                                  */
/* ================================================================== */

export function FireCalculator() {
  const [params, setParams] = useToolState({
    annualExpenses: "48000",
    currentPortfolio: "85000",
    monthlyContribution: "2000",
    annualReturn: "7",
    swr: "4",
  });

  const expenses = Math.max(1, num(params.annualExpenses));
  const swr = Math.max(1, Math.min(10, num(params.swr))) / 100;
  const fireNumber = expenses / swr;
  const r = Math.max(0, num(params.annualReturn)) / 100 / 12;
  const contrib = Math.max(0, num(params.monthlyContribution));
  let balance = Math.max(0, num(params.currentPortfolio));

  let months = 0;
  while (balance < fireNumber && months < 1200) {
    balance = balance * (1 + r) + contrib;
    months++;
  }
  const years = months / 12;

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <NumberField
              label="Annual retirement expenses"
              value={params.annualExpenses}
              onChange={(v) => setParams({ annualExpenses: v })}
              min={1}
            />
            <NumberField
              label="Current invested portfolio"
              value={params.currentPortfolio}
              onChange={(v) => setParams({ currentPortfolio: v })}
              min={0}
            />
            <NumberField
              label="Monthly investment"
              value={params.monthlyContribution}
              onChange={(v) => setParams({ monthlyContribution: v })}
              min={0}
            />
            <NumberField
              label="Expected real return (%/yr)"
              value={params.annualReturn}
              onChange={(v) => setParams({ annualReturn: v })}
              min={0}
              step={0.5}
            />
            <NumberField
              label="Safe withdrawal rate (%)"
              value={params.swr}
              onChange={(v) => setParams({ swr: v })}
              min={1}
              step={0.25}
            />
          </FieldGrid>
          <ToolShareBar />
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero
            label="Your FIRE number"
            value={fmtUSD(fireNumber)}
            sub={
              months >= 1200
                ? "Over 100 years at current contribution"
                : `Estimated ${fmtNum(years, 1)} years to Financial Independence`
            }
          />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="Lean FIRE (75%)" value={fmtUSD(fireNumber * 0.75)} />
            <StatRow label="Fat FIRE (150%)" value={fmtUSD(fireNumber * 1.5)} />
            <StatRow label="Monthly safe withdrawal" value={fmtUSD(expenses / 12)} />
          </div>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 4. Payment Fee Calculator (Stripe / PayPal / Wise)                  */
/* ================================================================== */

const FEE_PRESETS: Record<string, { label: string; pct: number; fixed: number }> = {
  "stripe-us": { label: "Stripe (US cards: 2.9% + $0.30)", pct: 2.9, fixed: 0.3 },
  "paypal-us": { label: "PayPal (Standard: 3.49% + $0.49)", pct: 3.49, fixed: 0.49 },
  "square-in": { label: "Square (In-person: 2.6% + $0.10)", pct: 2.6, fixed: 0.1 },
  custom: { label: "Custom fee rate", pct: 2.9, fixed: 0.3 },
};

export function PaymentFeeCalculator() {
  const [params, setParams] = useToolState({
    amount: "1000",
    preset: "stripe-us",
    pct: "2.9",
    fixed: "0.30",
    mode: "receive",
  });

  const preset = FEE_PRESETS[params.preset] ?? FEE_PRESETS["stripe-us"];
  const pct = params.preset === "custom" ? num(params.pct) : preset.pct;
  const fixed = params.preset === "custom" ? num(params.fixed) : preset.fixed;
  const rate = Math.max(0, Math.min(99, pct)) / 100;
  const target = Math.max(0, num(params.amount));

  const chargeAmount =
    params.mode === "receive" ? (target + fixed) / (1 - rate) : target;
  const fee = chargeAmount * rate + fixed;
  const netReceived = Math.max(0, chargeAmount - fee);

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <SelectField
            label="Processor"
            value={params.preset}
            onChange={(v) => setParams({ preset: v })}
            options={Object.entries(FEE_PRESETS).map(([value, p]) => ({
              value,
              label: p.label,
            }))}
          />
          <FieldGrid>
            <NumberField
              label={params.mode === "receive" ? "Amount you want to keep" : "Amount you charge"}
              value={params.amount}
              onChange={(v) => setParams({ amount: v })}
              min={0}
            />
            <SelectField
              label="Calculation mode"
              value={params.mode}
              onChange={(v) => setParams({ mode: v })}
              options={[
                { value: "receive", label: "Pass fee to customer (keep exact)" },
                { value: "charge", label: "Absorb fee (see net payout)" },
              ]}
            />
          </FieldGrid>
          {params.preset === "custom" && (
            <FieldGrid>
              <NumberField
                label="Percentage fee (%)"
                value={params.pct}
                onChange={(v) => setParams({ pct: v })}
                min={0}
                step={0.1}
              />
              <NumberField
                label="Fixed fee"
                value={params.fixed}
                onChange={(v) => setParams({ fixed: v })}
                min={0}
                step={0.05}
              />
            </FieldGrid>
          )}
          <ToolShareBar />
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero
            label={params.mode === "receive" ? "Invoice / charge amount" : "Net payout"}
            value={fmtUSD(params.mode === "receive" ? chargeAmount : netReceived)}
            sub={`Processing fee: ${fmtPct(pct)} + ${fixed.toFixed(2)}`}
          />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="Customer pays" value={fmtUSD(chargeAmount)} />
            <StatRow label="Processor fee" value={fmtUSD(fee)} />
            <StatRow label="You receive" value={fmtUSD(netReceived)} />
          </div>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 5. Receipt Generator                                                */
/* ================================================================== */

export function ReceiptGenerator() {
  const [business, setBusiness] = React.useState("Acme Studio");
  const [customer, setCustomer] = React.useState("Jane Doe");
  const [receiptNo, setReceiptNo] = React.useState("REC-1042");
  const [item, setItem] = React.useState("Design Consultation (2 hrs)");
  const [amount, setAmount] = React.useState("250.00");
  const [taxPct, setTaxPct] = React.useState("0");
  const [method, setMethod] = React.useState("Card ending in 4242");

  const subtotal = Math.max(0, num(amount));
  const tax = subtotal * (Math.max(0, num(taxPct)) / 100);
  const total = subtotal + tax;

  const downloadHtmlReceipt = () => {
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${receiptNo}</title>
<style>body{font-family:system-ui,sans-serif;max-width:520px;margin:40px auto;padding:24px;border:1px solid #e5e7eb;border-radius:8px}h1{margin:0 0 4px;font-size:20px}table{width:100%;border-collapse:collapse;margin:20px 0}td,th{padding:8px 0;border-bottom:1px solid #e5e7eb;text-align:left}td:last-child,th:last-child{text-align:right}</style></head>
<body><h1>${business}</h1><p>Receipt <strong>${receiptNo}</strong> • ${new Date().toLocaleDateString()}</p>
<p>Received from: <strong>${customer}</strong><br>Payment method: ${method}</p>
<table><tr><th>Description</th><th>Amount</th></tr>
<tr><td>${item}</td><td>${subtotal.toFixed(2)}</td></tr>
<tr><td>Tax (${taxPct}%)</td><td>${tax.toFixed(2)}</td></tr>
<tr><td><strong>Total Paid</strong></td><td><strong>${total.toFixed(2)}</strong></td></tr></table>
<p style="color:#6b7280;font-size:13px">Thank you for your business.</p></body></html>`;
    downloadBlob(`${receiptNo.toLowerCase()}.html`, new Blob([html], { type: "text/html" }));
  };

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <TextField label="Business name" value={business} onChange={setBusiness} />
            <TextField label="Customer name" value={customer} onChange={setCustomer} />
            <TextField label="Receipt #" value={receiptNo} onChange={setReceiptNo} />
            <TextField label="Payment method" value={method} onChange={setMethod} />
            <TextField label="Item / description" value={item} onChange={setItem} />
            <NumberField label="Amount" value={amount} onChange={setAmount} min={0} />
            <NumberField label="Tax (%)" value={taxPct} onChange={setTaxPct} min={0} />
          </FieldGrid>
          <Button onClick={downloadHtmlReceipt} className="w-full">
            <Download className="mr-2 h-4 w-4" />
            Download Printable Receipt
          </Button>
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero label="Total paid" value={fmtUSD(total)} sub={`${receiptNo} • ${method}`} />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="Subtotal" value={fmtUSD(subtotal)} />
            <StatRow label={`Tax (${taxPct}%)`} value={fmtUSD(tax)} />
            <StatRow label="Total" value={fmtUSD(total)} />
          </div>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 6. Quote / Estimate Generator                                       */
/* ================================================================== */

export function QuoteGenerator() {
  const [business, setBusiness] = React.useState("Acme Studio");
  const [client, setClient] = React.useState("Northstar Co.");
  const [quoteNo, setQuoteNo] = React.useState("Q-2026-01");
  const [validDays, setValidDays] = React.useState("30");
  const [scope, setScope] = React.useState("Website redesign & launch");
  const [amount, setAmount] = React.useState("3500");
  const [depositPct, setDepositPct] = React.useState("50");

  const total = Math.max(0, num(amount));
  const deposit = total * (Math.min(100, Math.max(0, num(depositPct))) / 100);

  const downloadQuote = () => {
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${quoteNo}</title>
<style>body{font-family:system-ui,sans-serif;max-width:560px;margin:40px auto;padding:24px;border:1px solid #e5e7eb;border-radius:8px}h1{margin:0 0 4px;font-size:20px}table{width:100%;border-collapse:collapse;margin:20px 0}td,th{padding:8px 0;border-bottom:1px solid #e5e7eb;text-align:left}td:last-child,th:last-child{text-align:right}</style></head>
<body><h1>${business} — Project Quote</h1><p>Quote <strong>${quoteNo}</strong> • Valid for ${validDays} days</p>
<p>Prepared for: <strong>${client}</strong></p>
<table><tr><th>Scope</th><th>Estimate</th></tr>
<tr><td>${scope}</td><td>${total.toFixed(2)}</td></tr>
<tr><td>Deposit due on acceptance (${depositPct}%)</td><td>${deposit.toFixed(2)}</td></tr></table>
</body></html>`;
    downloadBlob(`${quoteNo.toLowerCase()}.html`, new Blob([html], { type: "text/html" }));
  };

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <TextField label="Your business" value={business} onChange={setBusiness} />
            <TextField label="Client name" value={client} onChange={setClient} />
            <TextField label="Quote #" value={quoteNo} onChange={setQuoteNo} />
            <NumberField label="Valid for (days)" value={validDays} onChange={setValidDays} min={1} />
            <TextField label="Project scope" value={scope} onChange={setScope} />
            <NumberField label="Estimated total" value={amount} onChange={setAmount} min={0} />
            <NumberField label="Deposit (%)" value={depositPct} onChange={setDepositPct} min={0} />
          </FieldGrid>
          <Button onClick={downloadQuote} className="w-full">
            <Download className="mr-2 h-4 w-4" />
            Download Printable Quote
          </Button>
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero label="Estimated total" value={fmtUSD(total)} sub={`Valid ${validDays} days • ${quoteNo}`} />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label={`Deposit (${depositPct}%)`} value={fmtUSD(deposit)} />
            <StatRow label="Balance on completion" value={fmtUSD(total - deposit)} />
          </div>
        </div>
      }
    />
  );
}
