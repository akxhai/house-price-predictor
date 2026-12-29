import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowUpRight, Trash2 } from 'lucide-react';
import { PredictionRecord } from '../types/housing';
import { formatCurrencyUSD, formatRawValue } from '../utils/validation';

interface SessionHistoryProps {
  records: PredictionRecord[];
  onLoadInputs: (record: PredictionRecord) => void;
  onClearHistory: () => void;
}

export function SessionHistory({ records, onLoadInputs, onClearHistory }: SessionHistoryProps) {
  if (records.length === 0) {
    return null;
  }

  const chartData = [...records].reverse().map((record, index) => ({
    name: `#${index + 1}`,
    label: `${record.inputs.Latitude.toFixed(2)}°N, ${Math.abs(record.inputs.Longitude).toFixed(2)}°W`,
    priceUsd: record.result.predicted_price_usd,
    medInc: record.inputs.MedInc,
  }));

  return (
    <section
      aria-labelledby="session-history-heading"
      className="mt-12 rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
    >
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3
            id="session-history-heading"
            className="font-display text-lg font-semibold text-slate-900"
          >
            Session Prediction Log
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Live responses returned by the FastAPI model during this browser session (
            <span className="font-mono tabular-nums">{records.length}</span>).
          </p>
        </div>

        <button
          type="button"
          onClick={onClearHistory}
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Clear Log</span>
        </button>
      </div>

      {/* Comparison Bar Chart when 2+ real API predictions exist */}
      {records.length >= 2 && (
        <div className="mt-6 h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 16, left: 10, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: '#64748b', fontSize: 12 }}
                axisLine={{ stroke: '#cbd5e1' }}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(val: number) => `$${Math.round(val / 1000)}k`}
                tick={{ fill: '#64748b', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={64}
              />
              <Tooltip
                cursor={{ fill: '#f1f5f9' }}
                contentStyle={{
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0',
                  boxShadow: '0 4px 12px rgba(15, 23, 42, 0.06)',
                  fontSize: '12px',
                }}
                formatter={(value: unknown) => [
                  formatCurrencyUSD(Number(value ?? 0)),
                  'Predicted Median Value',
                ]}
                labelFormatter={(_label, payload) => {
                  const row = payload?.[0]?.payload as { label?: string } | undefined;
                  return row?.label ? `Location: ${row.label}` : '';
                }}
              />
              <Bar dataKey="priceUsd" fill="#0f766e" radius={[6, 6, 0, 0]} maxBarSize={56} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Comparison Table */}
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
              <th className="py-2.5 pr-4">Time</th>
              <th className="py-2.5 px-3">Coordinates</th>
              <th className="py-2.5 px-3 text-right">MedInc</th>
              <th className="py-2.5 px-3 text-right">HouseAge</th>
              <th className="py-2.5 px-3 text-right">Raw Value</th>
              <th className="py-2.5 px-3 text-right">Predicted Price</th>
              <th className="py-2.5 pl-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {records.map((record) => (
              <tr key={record.id} className="transition-colors hover:bg-slate-50/70">
                <td className="py-3 pr-4 font-mono text-xs text-slate-500 tabular-nums whitespace-nowrap">
                  {record.timestamp}
                </td>
                <td className="py-3 px-3 font-mono text-xs text-slate-700 tabular-nums whitespace-nowrap">
                  {record.inputs.Latitude.toFixed(2)}°N, {Math.abs(record.inputs.Longitude).toFixed(2)}°W
                </td>
                <td className="py-3 px-3 text-right font-mono text-xs text-slate-800 tabular-nums">
                  {record.inputs.MedInc}
                </td>
                <td className="py-3 px-3 text-right font-mono text-xs text-slate-800 tabular-nums">
                  {record.inputs.HouseAge}
                </td>
                <td className="py-3 px-3 text-right font-mono text-xs text-slate-600 tabular-nums">
                  {formatRawValue(record.result.predicted_value)}
                </td>
                <td className="py-3 px-3 text-right font-mono text-sm font-semibold text-slate-900 tabular-nums whitespace-nowrap">
                  {formatCurrencyUSD(record.result.predicted_price_usd, record.result.currency)}
                </td>
                <td className="py-3 pl-4 text-right">
                  <button
                    type="button"
                    onClick={() => onLoadInputs(record)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-teal-700 hover:text-teal-800 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
                  >
                    <span>Load</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
