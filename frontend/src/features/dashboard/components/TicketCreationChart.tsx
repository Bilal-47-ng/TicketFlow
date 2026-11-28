import { Ticket } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Line,
} from "recharts";
type TicketCreationChartProps = {
  data: {
    date: string;
    count: number;
  }[];
  isLoading: boolean;
  isError: boolean;
  noTickets: boolean;
};

function TicketCreationChart({
  data,
  isLoading,
  isError,
  noTickets,
}: TicketCreationChartProps) {
  return (
    <section>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 p-2">
          <h2 className="text-xl font-bold text-slate-900">
            Tickets Over Time
          </h2>
          <span className="text-sm font-medium text-slate-500">
            Daily ticket creation over the last 30 days
          </span>
        </div>
        {isLoading ? (
          <div className="flex h-75  items-center justify-center text-sm text-slate-500">
            Loading chart data...
          </div>
        ) : isError ? (
          <div className="flex h-75 items-center justify-center text-sm text-red-500">
            Failed to load ticket creation history
          </div>
        ) : data.length > 0 && noTickets ? (
          <div className="flex h-75 flex-col items-center justify-center gap-2 text-center">
            <Ticket size={32} className="text-slate-400" />
            <p className="font-medium text-slate-700">
              No tickets created in the last 30 days
            </p>

            <p className="text-sm text-slate-500">
              Your ticket activity will appear here.
            </p>
          </div>
        ) : (
          <ResponsiveContainer height={300} width="100%">
            <LineChart data={data}>
              <CartesianGrid
                vertical={false}
                strokeDasharray="3 3"
                stroke="#E2E8F0"
              />
              <XAxis
                dataKey="date"
                tickMargin={10}
                tickLine={false}
                axisLine={false}
                minTickGap={20}
                tickFormatter={(value: string) => {
                  const date = new Date(`${value}T00:00:00`);

                  return date.toLocaleDateString("en", {
                    month: "short",
                    day: "numeric",
                  });
                }}
              />
              <YAxis
                width={35}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  borderRadius: "12px",
                  border: "1px solid #E5E7EB",
                }}
                labelStyle={{ color: "#374151", fontWeight: 600 }}
                itemStyle={{ color: "#3B82F6" }}
                cursor={{ stroke: "#93C5FD", strokeDasharray: "3 3" }}
              />
              <Line
                name="Tickets"
                dataKey="count"
                type="monotone"
                stroke="#3B82F6"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}

export { TicketCreationChart };
