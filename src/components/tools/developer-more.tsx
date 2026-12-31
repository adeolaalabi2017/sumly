"use client";

import * as React from "react";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CalcLayout,
  FieldGrid,
  NumberField,
  ResultHero,
  SelectField,
  StatRow,
  Verdict,
} from "./ui";
import { fmtNum, num } from "@/lib/format";
import { useToolState } from "@/hooks/use-tool-state";
import { ToolShareBar } from "@/components/site/tool-share-bar";

/* ================================================================== */
/* 1. AI Token & API Cost Calculator                                   */
/* ================================================================== */

const LLM_PRICING: Record<string, { label: string; inPer1M: number; outPer1M: number }> = {
  "gpt-5": { label: "GPT-5 ($1.25 / $10.00 per 1M)", inPer1M: 1.25, outPer1M: 10 },
  "gpt-5-mini": { label: "GPT-5 mini ($0.25 / $2.00 per 1M)", inPer1M: 0.25, outPer1M: 2 },
  "claude-sonnet-5.6": { label: "Claude Sonnet 5.6 ($2.00 / $10.00 per 1M)", inPer1M: 2, outPer1M: 10 },
  "claude-opus-5.6": { label: "Claude Opus 5.6 ($4.00 / $20.00 per 1M)", inPer1M: 4, outPer1M: 20 },
  "claude-haiku-5.5": { label: "Claude Haiku 5.5 ($0.10 / $0.50 per 1M, <100k)", inPer1M: 0.1, outPer1M: 0.5 },
  "gemini-3.8-flash": { label: "Gemini 3.8 Flash ($1.50 / $7.50 per 1M, std Jan 2027)", inPer1M: 1.5, outPer1M: 7.5 },
  "gemini-3.1-pro": { label: "Gemini 3.1 Pro ($2.00 / $12.00 per 1M, ≤200k)", inPer1M: 2, outPer1M: 12 },
};

export function AiTokenCostCalculator() {
  const [params, setParams] = useToolState({
    model: "gpt-5-mini",
    inputTokens: "2000",
    outputTokens: "600",
    requestsPerDay: "1000",
  });

  const spec = LLM_PRICING[params.model] ?? LLM_PRICING["gpt-5-mini"];
  const inTok = Math.max(0, num(params.inputTokens));
  const outTok = Math.max(0, num(params.outputTokens));
  const reqs = Math.max(0, num(params.requestsPerDay));

  const perRequest = (inTok / 1_000_000) * spec.inPer1M + (outTok / 1_000_000) * spec.outPer1M;
  const daily = perRequest * reqs;
  const monthly = daily * 30;

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <SelectField
            label="Model pricing preset"
            value={params.model}
            onChange={(v) => setParams({ model: v })}
            options={Object.entries(LLM_PRICING).map(([value, m]) => ({
              value,
              label: m.label,
            }))}
          />
          <FieldGrid>
            <NumberField
              label="Input tokens / request"
              value={params.inputTokens}
              onChange={(v) => setParams({ inputTokens: v })}
              min={0}
            />
            <NumberField
              label="Output tokens / request"
              value={params.outputTokens}
              onChange={(v) => setParams({ outputTokens: v })}
              min={0}
            />
            <NumberField
              label="Requests / day"
              value={params.requestsPerDay}
              onChange={(v) => setParams({ requestsPerDay: v })}
              min={0}
            />
          </FieldGrid>
          <ToolShareBar />
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero
            label="Estimated monthly cost"
            value={`$${fmtNum(monthly, 2)}`}
            sub={`$${fmtNum(daily, 2)} / day • $${fmtNum(perRequest, 5)} / request`}
          />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="Input rate" value={`$${spec.inPer1M} / 1M tokens`} />
            <StatRow label="Output rate" value={`$${spec.outPer1M} / 1M tokens`} />
            <StatRow label="Monthly requests" value={fmtNum(reqs * 30, 0)} />
          </div>
        </div>
      }
    />
  );
}

/* ================================================================== */
/* 2. SQL Formatter                                                    */
/* ================================================================== */

const SQL_KEYWORDS = [
  "SELECT", "FROM", "WHERE", "AND", "OR", "INNER JOIN", "LEFT JOIN", "RIGHT JOIN",
  "JOIN", "ON", "GROUP BY", "ORDER BY", "HAVING", "LIMIT", "OFFSET", "INSERT INTO",
  "VALUES", "UPDATE", "SET", "DELETE FROM",
];

function formatSql(raw: string): string {
  let out = raw.replace(/\s+/g, " ").trim();
  for (const kw of SQL_KEYWORDS) {
    const re = new RegExp(`\\b${kw.replace(/ /g, "\\s+")}\\b`, "gi");
    out = out.replace(re, `\n${kw}`);
  }
  return out.replace(/,\s*/g, ",\n  ").trim();
}

export function SqlFormatter() {
  const [sql, setSql] = React.useState(
    "select id, name, email from users left join orders on users.id = orders.user_id where users.active = 1 order by users.id desc limit 25"
  );
  const formatted = React.useMemo(() => formatSql(sql), [sql]);

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <textarea
            value={sql}
            onChange={(e) => setSql(e.target.value)}
            rows={7}
            placeholder="Paste SQL query..."
            className="w-full rounded-md border border-border bg-background p-3 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => navigator.clipboard.writeText(formatted)}
            className="w-full"
          >
            <Copy className="mr-2 h-4 w-4" /> Copy Formatted SQL
          </Button>
        </div>
      }
      results={
        <pre className="rounded-lg border border-border bg-muted/50 p-4 text-xs font-mono whitespace-pre-wrap overflow-x-auto">
          {formatted}
        </pre>
      }
    />
  );
}

/* ================================================================== */
/* 3. YAML <-> JSON Converter                                          */
/* ================================================================== */

function jsonToYaml(val: unknown, indent = 0): string {
  const pad = "  ".repeat(indent);
  if (val === null || val === undefined) return "null";
  if (typeof val !== "object") return String(val);
  if (Array.isArray(val)) {
    return val.map((item) => `${pad}- ${jsonToYaml(item, indent + 1).trimStart()}`).join("\n");
  }
  return Object.entries(val as Record<string, unknown>)
    .map(([k, v]) =>
      typeof v === "object" && v !== null
        ? `${pad}${k}:\n${jsonToYaml(v, indent + 1)}`
        : `${pad}${k}: ${jsonToYaml(v, 0)}`
    )
    .join("\n");
}

function simpleYamlToJson(yaml: string): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const line of yaml.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const idx = trimmed.indexOf(":");
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx).trim();
    const rawVal = trimmed.slice(idx + 1).trim();
    if (rawVal === "true") out[key] = true;
    else if (rawVal === "false") out[key] = false;
    else if (rawVal !== "" && !Number.isNaN(Number(rawVal))) out[key] = Number(rawVal);
    else out[key] = rawVal.replace(/^["']|["']$/g, "");
  }
  return out;
}

export function YamlJsonConverter() {
  const [mode, setMode] = React.useState("json-to-yaml");
  const [input, setInput] = React.useState('{\n  "name": "sumly",\n  "static": true,\n  "tools": 220\n}');

  const { output, error } = React.useMemo(() => {
    try {
      if (mode === "json-to-yaml") {
        return { output: jsonToYaml(JSON.parse(input)), error: null };
      }
      return { output: JSON.stringify(simpleYamlToJson(input), null, 2), error: null };
    } catch (e) {
      return { output: "", error: e instanceof Error ? e.message : "Invalid input" };
    }
  }, [input, mode]);

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <SelectField
            label="Direction"
            value={mode}
            onChange={setMode}
            options={[
              { value: "json-to-yaml", label: "JSON → YAML" },
              { value: "yaml-to-json", label: "YAML → JSON" },
            ]}
          />
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={8}
            className="w-full rounded-md border border-border bg-background p-3 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <Button
            type="button"
            variant="outline"
            disabled={!output}
            onClick={() => navigator.clipboard.writeText(output)}
            className="w-full"
          >
            <Copy className="mr-2 h-4 w-4" /> Copy Output
          </Button>
        </div>
      }
      results={
        error ? (
          <Verdict tone="bad"><strong>"Parse error"</strong> — {error}</Verdict>
        ) : (
          <pre className="rounded-lg border border-border bg-muted/50 p-4 text-xs font-mono whitespace-pre-wrap overflow-x-auto">
            {output}
          </pre>
        )
      }
    />
  );
}

/* ================================================================== */
/* 4. CIDR / IPv4 Subnet Calculator                                    */
/* ================================================================== */

function ipToInt(ip: string): number | null {
  const parts = ip.trim().split(".");
  if (parts.length !== 4) return null;
  let out = 0;
  for (const p of parts) {
    const n = Number(p);
    if (!Number.isInteger(n) || n < 0 || n > 255) return null;
    out = (out << 8) | n;
  }
  return out >>> 0;
}

function intToIp(n: number): string {
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
}

export function CidrSubnetCalculator() {
  const [ip, setIp] = React.useState("192.168.1.10");
  const [prefix, setPrefix] = React.useState("24");

  const ipInt = ipToInt(ip);
  const p = Math.max(0, Math.min(32, Math.floor(num(prefix))));
  const mask = p === 0 ? 0 : (0xffffffff << (32 - p)) >>> 0;
  const network = ipInt !== null ? (ipInt & mask) >>> 0 : 0;
  const broadcast = ipInt !== null ? (network | (~mask >>> 0)) >>> 0 : 0;
  const totalHosts = Math.pow(2, 32 - p);
  const usableHosts = p >= 31 ? totalHosts : Math.max(0, totalHosts - 2);

  return (
    <CalcLayout
      inputs={
        <div className="space-y-4">
          <FieldGrid>
            <div className="space-y-1.5">
              <label htmlFor="cidr-ip" className="text-sm font-medium">
                IPv4 address
              </label>
              <input
                value={ip}
                onChange={(e) => setIp(e.target.value)}
                className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-mono"
              />
            </div>
            <NumberField
              label="CIDR prefix (/0–/32)"
              value={prefix}
              onChange={setPrefix}
              min={0}
            />
          </FieldGrid>
        </div>
      }
      results={
        ipInt === null ? (
          <Verdict tone="bad"><strong>"Invalid IPv4 address"</strong> — "Enter four octets between 0 and 255."</Verdict>
        ) : (
          <div className="space-y-4">
            <ResultHero
              label="Network address"
              value={`${intToIp(network)}/${p}`}
              sub={`${fmtNum(usableHosts, 0)} usable host addresses`}
            />
            <div className="divide-y divide-border rounded-lg border border-border px-4">
              <StatRow label="Subnet mask" value={intToIp(mask)} />
              <StatRow label="Broadcast address" value={intToIp(broadcast)} />
              <StatRow
                label="Usable range"
                value={p >= 31 ? `${intToIp(network)} – ${intToIp(broadcast)}` : `${intToIp(network + 1)} – ${intToIp(broadcast - 1)}`}
              />
            </div>
          </div>
        )
      }
    />
  );
}

/* ================================================================== */
/* 5. Chmod Calculator                                                 */
/* ================================================================== */

type PermBits = { r: boolean; w: boolean; x: boolean };

export function ChmodCalculator() {
  const [owner, setOwner] = React.useState<PermBits>({ r: true, w: true, x: true });
  const [group, setGroup] = React.useState<PermBits>({ r: true, w: false, x: true });
  const [pub, setPub] = React.useState<PermBits>({ r: true, w: false, x: true });

  const toNum = (b: PermBits) => (b.r ? 4 : 0) + (b.w ? 2 : 0) + (b.x ? 1 : 0);
  const toSym = (b: PermBits) => `${b.r ? "r" : "-"}${b.w ? "w" : "-"}${b.x ? "x" : "-"}`;

  const octal = `${toNum(owner)}${toNum(group)}${toNum(pub)}`;
  const symbolic = `${toSym(owner)}${toSym(group)}${toSym(pub)}`;

  const renderGroup = (
    title: string,
    state: PermBits,
    setState: React.Dispatch<React.SetStateAction<PermBits>>
  ) => (
    <div className="rounded-lg border border-border p-3 space-y-2">
      <div className="text-sm font-medium">{title}</div>
      <div className="flex gap-4 text-sm">
        {(["r", "w", "x"] as const).map((k) => (
          <label key={k} className="flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={state[k]}
              onChange={(e) => setState((prev) => ({ ...prev, [k]: e.target.checked }))}
            />
            {k === "r" ? "Read (4)" : k === "w" ? "Write (2)" : "Execute (1)"}
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <CalcLayout
      inputs={
        <div className="space-y-3">
          {renderGroup("Owner", owner, setOwner)}
          {renderGroup("Group", group, setGroup)}
          {renderGroup("Public / Others", pub, setPub)}
        </div>
      }
      results={
        <div className="space-y-4">
          <ResultHero label="Octal permission" value={octal} sub={`chmod ${octal} filename`} />
          <div className="divide-y divide-border rounded-lg border border-border px-4">
            <StatRow label="Symbolic" value={symbolic} />
            <StatRow label="Command" value={`chmod ${octal} file`} />
          </div>
        </div>
      }
    />
  );
}
