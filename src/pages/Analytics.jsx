import { useEffect, useState } from "react";
import Card from "../components/ui/Card";
import { createInitialState, tickState } from "../data/mockGenerator";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { PieChart, Pie, Cell } from "recharts";

export default function Analytics() {
  const [state, setState] = useState(() => createInitialState());

  useEffect(() => {
    const id = setInterval(() => setState((s) => tickState(s)), 1000);
    return () => clearInterval(id);
  }, []);
  const trafficByType = Object.values(
    state.devices.reduce((acc, d) => {
      if (!acc[d.type]) {
        acc[d.type] = { name: d.type, value: 0 };
      }
      acc[d.type].value += d.trafficMbps;
      return acc;
    }, {})
  );

  return (
    <>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
        <Card className="p-4">
          <div className="font-[lale] text-xl mb-3">روند ترافیک</div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={state.trafficSeries}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="value" strokeWidth={2} dot />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-4">
          <div className="font-[lale] text-xl mb-3">ترافیک کاربران فعال</div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={state.activeUsersSeries}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="value" strokeWidth={2} dot />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 mt-3">
        <Card className="p-4">
          <div className="font-[lale] text-xl mb-3">هشدارها</div>

          <div className="space-y-2">
            {state.alerts.slice(0, 6).map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between rounded-xl border border-slate-200/60 dark:border-slate-700/60 p-3"
              >
                <div>
                  <div className="text-sm font-semibold">{a.text}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {new Date().toLocaleTimeString()}
                  </div>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold
            ${
              a.level === "critical"
                ? "bg-rose-100 text-rose-800 dark:bg-rose-900/40 dark:text-rose-200"
                : a.level === "warning"
                ? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200"
                : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
            }`}
                >
                  {a.level}
                </span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="p-4">
          <div className="font-[lale] text-xl  mb-3">
          سهم ترافیک هر نوع دستگاه‌ها
          </div>

          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={trafficByType}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={3}
                >
                  {trafficByType.map((_, i) => (
                    <Cell
                      key={i}
                      fill={["#0f172a", "#334155", "#64748b", "#94a3b8"][i % 4]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </>
  );
}
