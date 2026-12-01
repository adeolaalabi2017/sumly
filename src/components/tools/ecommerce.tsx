"use client";

import * as React from "react";
import {
  CalcLayout,
  FieldGrid,
  NumberField,
  ResultHero,
  SelectField,
  StatRow,
  Verdict,
} from "./ui";
import { fmtPct, fmtUSD, num } from "@/lib/format";
import { useToolState } from "@/hooks/use-tool-state";
import { ToolShareBar } from "@/components/site/tool-share-bar";

/* ================================================================== */
/* 1. Marketplace Fee & Profit Calculator                              */
/* ================================================================== */

const MARKETPLACES: Record<string, { label: string; pct: number; fixed: number }> = {
  shopify: { label: "Shopify Payments (2.9% + $0.30)", pct: 2.9, fixed: 0.3 },
  amazon: { label: "Amazon Referral (15%)", pct: 15, fixed: 0 },
  etsy: { label: "Etsy (6.5% + 3% + $0.25)", pct: 9.5, fixed: 0.25 },
  ebay: { label: "eBay (13.25% + $0.30)", pct: 13.25, fixed: 0.3 },
};

export function MarketplaceFeeCalculator() {
  const [params, setParams] = useToolState({
    platform: "shopify",
    price: "49.99",
    cogs: "16",
    shipping: "5",
    adCost: "8",
  });

  const spec = MARKETPLACES[params.platform] ?? MARKETPLACES.shopify;
  const price = Math.max(0, num(params.price));
  const cogs = Math.max(0, num(params.cogs));
  const shipping = Math.max(0, num(params.shipping));
  const adCost = Math.max(0, num(params.adCost));

  const fee = price * (spec.pct / 100) + spec.fixed;
  const netProfit = price - cogs - shipping - adCost - fee;
  const margin = price > 0 ? (netProfit / price) * 100 : 0;

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <SelectField
            label="Marketplace / Platform"
            value={params.platform}
            onChange={(v) => setParams({ platform: v })}
            options={Object.entries(MARKETPLACES).map(([value, m]) => ({ value, label: m.label }))}
          />
          <FieldGrid>
            <NumberField label="Selling price" value={params.price} onChange={(v) => setParams({ price: v })} min={0} />
            <NumberField label="Product cost (COGS)" value={params.cogs} onChange={(v) => setParams({ cogs: v })} min={0} />
            <NumberField label="Shipping cost" value={params.shipping} onChange={(v) => setParams({ shipping: v })} min={0} />
            <NumberField label="Ad spend / order" value={params.adCost} onChange={(v) => setParams({ adCost: v })} min={0} />
          </FieldGrid>
          <ToolShareBar />
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero
            label="Net profit per order"
            value={fmtUSD(netProfit)}
            sub={`Profit margin: ${fmtPct(margin)}`}
          />
          <Verdict tone={netProfit >= 0 ? "good" : "bad"}>
            <strong>{netProfit >= 0 ? "Profitable order" : "Unprofitable order"}</strong> — Platform fees take {fmtUSD(fee)} ({fmtPct(spec.pct)} + {fmtUSD(spec.fixed)}).
          </Verdict>
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="Platform fee" value={fmtUSD(fee)} />
            <StatRow label="Total costs" value={fmtUSD(cogs + shipping + adCost + fee)} />
            <StatRow label="Net margin" value={fmtPct(margin)} />
          </div>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 2. Landed Cost Calculator                                           */
/* ================================================================== */

export function LandedCostCalculator() {
  const [params, setParams] = useToolState({
    units: "500",
    unitPrice: "8.50",
    freight: "650",
    dutyPct: "7.5",
    insurance: "85",
    other: "120",
  });

  const units = Math.max(1, Math.round(num(params.units)));
  const productTotal = units * Math.max(0, num(params.unitPrice));
  const freight = Math.max(0, num(params.freight));
  const duty = productTotal * (Math.max(0, num(params.dutyPct)) / 100);
  const insurance = Math.max(0, num(params.insurance));
  const other = Math.max(0, num(params.other));

  const totalLanded = productTotal + freight + duty + insurance + other;
  const perUnit = totalLanded / units;

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <NumberField label="Order quantity (units)" value={params.units} onChange={(v) => setParams({ units: v })} min={1} />
            <NumberField label="Unit supplier price" value={params.unitPrice} onChange={(v) => setParams({ unitPrice: v })} min={0} step={0.1} />
            <NumberField label="Freight / shipping" value={params.freight} onChange={(v) => setParams({ freight: v })} min={0} />
            <NumberField label="Customs duty (%)" value={params.dutyPct} onChange={(v) => setParams({ dutyPct: v })} min={0} step={0.5} />
            <NumberField label="Insurance" value={params.insurance} onChange={(v) => setParams({ insurance: v })} min={0} />
            <NumberField label="Handling / broker fees" value={params.other} onChange={(v) => setParams({ other: v })} min={0} />
          </FieldGrid>
          <ToolShareBar />
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero
            label="Landed cost per unit"
            value={fmtUSD(perUnit)}
            sub={`Total shipment landed cost: ${fmtUSD(totalLanded)}`}
          />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="Product subtotal" value={fmtUSD(productTotal)} />
            <StatRow label="Customs duty" value={fmtUSD(duty)} />
            <StatRow label="Freight & fees" value={fmtUSD(freight + insurance + other)} />
          </div>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 3. Bundle Pricing Calculator                                        */
/* ================================================================== */

export function BundlePricingCalculator() {
  const [params, setParams] = useToolState({
    retailSum: "120",
    cogsSum: "42",
    discountPct: "15",
    shipping: "6",
  });

  const retail = Math.max(0, num(params.retailSum));
  const cogs = Math.max(0, num(params.cogsSum));
  const disc = Math.min(95, Math.max(0, num(params.discountPct))) / 100;
  const shipping = Math.max(0, num(params.shipping));

  const bundlePrice = retail * (1 - disc);
  const profit = bundlePrice - cogs - shipping;
  const margin = bundlePrice > 0 ? (profit / bundlePrice) * 100 : 0;

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <NumberField label="Combined retail value" value={params.retailSum} onChange={(v) => setParams({ retailSum: v })} min={0} />
            <NumberField label="Combined product cost" value={params.cogsSum} onChange={(v) => setParams({ cogsSum: v })} min={0} />
            <NumberField label="Bundle discount (%)" value={params.discountPct} onChange={(v) => setParams({ discountPct: v })} min={0} />
            <NumberField label="Bundle shipping cost" value={params.shipping} onChange={(v) => setParams({ shipping: v })} min={0} />
          </FieldGrid>
          <ToolShareBar />
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero
            label="Recommended bundle price"
            value={fmtUSD(bundlePrice)}
            sub={`Customer saves ${fmtUSD(retail - bundlePrice)} (${fmtPct(disc * 100)})`}
          />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="Gross profit" value={fmtUSD(profit)} />
            <StatRow label="Bundle margin" value={fmtPct(margin)} />
          </div>
        </div>
      }
    />
  );
}
