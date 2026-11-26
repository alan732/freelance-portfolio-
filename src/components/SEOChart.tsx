"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import type { MonthlyMetricPoint } from "@/data/seo-data";
import { useTheme } from "./ThemeProvider";
import { DataDisclosure } from "./DataDisclosure";

export function SEOChart({
  data,
  brandName,
}: {
  data: MonthlyMetricPoint[];
  brandName: string;
}) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const gridColor = isDark ? "#353731" : "#E2E0D7";
  const axisColor = isDark ? "#AAA99F" : "#77776F";
  const accentColor = isDark ? "#C5A17C" : "#A77D5D";
  const barColor = isDark ? "#F2F0E9" : "#20211F";

  const tooltipStyle = {
    backgroundColor: isDark ? "#1D1F1D" : "#FFFFFF",
    border: `1px solid ${gridColor}`,
    borderRadius: "2px",
    color: isDark ? "#F2F0E9" : "#20211F",
    fontSize: "12px",
    fontFamily: "var(--font-dm-mono), monospace",
  };

  return (
    <div className="space-y-8">
      {/* Impressions */}
      <div className="bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8 rounded-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              {brandName} · Synthetic 6-Month Timeline
            </p>
            <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] mt-1">
              Illustrative Organic Impressions
            </h3>
          </div>
          <DataDisclosure compact />
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="impAreaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={accentColor} stopOpacity={0.32} />
                  <stop offset="95%" stopColor={accentColor} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: axisColor }}
                axisLine={{ stroke: gridColor }}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: axisColor }}
                axisLine={{ stroke: gridColor }}
                tickLine={false}
              />
              <Tooltip contentStyle={tooltipStyle} />
              <Area
                type="monotone"
                dataKey="impressions"
                name="Illustrative Impressions"
                stroke={accentColor}
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#impAreaFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Clicks & Average Position */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8 rounded-sm">
          <div className="mb-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              {brandName} · Synthetic Clicks
            </p>
            <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] mt-1 mb-3">
              Illustrative Organic Clicks
            </h3>
            <DataDisclosure compact />
          </div>

          <div className="h-60 w-full mt-5">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11, fill: axisColor }}
                  axisLine={{ stroke: gridColor }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: axisColor }}
                  axisLine={{ stroke: gridColor }}
                  tickLine={false}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar
                  dataKey="clicks"
                  name="Illustrative Clicks"
                  fill={barColor}
                  radius={[2, 2, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[var(--surface)] border border-[var(--border)] p-6 sm:p-8 rounded-sm">
          <div className="mb-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
              {brandName} · Synthetic Rank Trend
            </p>
            <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] mt-1 mb-3">
              Illustrative Average Position
            </h3>
            <DataDisclosure compact />
          </div>

          <div className="h-60 w-full mt-5">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 10, right: 10, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11, fill: axisColor }}
                  axisLine={{ stroke: gridColor }}
                  tickLine={false}
                />
                <YAxis
                  reversed
                  domain={[15, 45]}
                  tick={{ fontSize: 11, fill: axisColor }}
                  axisLine={{ stroke: gridColor }}
                  tickLine={false}
                />
                <Tooltip contentStyle={tooltipStyle} />
                <Line
                  type="monotone"
                  dataKey="avgPosition"
                  name="Illustrative Avg Position"
                  stroke={accentColor}
                  strokeWidth={2.2}
                  dot={{ r: 3.5, fill: accentColor }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
