import { Ticket } from "lucide-react";
import {
  Tooltip,
  ResponsiveContainer,
  Pie,
  PieChart,
  Cell,
  Label,
} from "recharts";

type TicketStatusChartProps = {
  chart: {
    name: string;
    value: number;
    color: string;
  }[];
  chartLegend: {
    name: string;
    value: number;
    color: string;
    percentage: number;
  }[];
  isLoading: boolean;
  isError: boolean;
  totalTickets: number;
};
function TicketStatusChart({
  chart,
  chartLegend,
  isLoading,
  isError,
  totalTickets,
}: TicketStatusChartProps) {
  return (
    <>
      {isLoading ? (
        <div className="flex h-72 items-center justify-center text-sm text-slate-500">
          Loading ticket statistics...
        </div>
      ) : isError ? (
        <div className="flex h-72 items-center justify-center text-sm text-red-500">
          Failed to load ticket statistics
        </div>
      ) : totalTickets === 0 ? (
        <div className="flex h-72 flex-col items-center justify-center gap-2 text-center">
          <Ticket size={32} className="text-slate-400" />
          <p className="font-medium text-slate-700">No tickets yet</p>
          <p className="text-sm text-slate-500">
            Create your first ticket to see your statistics
          </p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-6 md:flex-row">
          {/* Donut Chart */}
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chart}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={75}
                  outerRadius={105}
                  paddingAngle={4}>
                  {chart.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                  <Label
                    position="center"
                    content={() => (
                      <text
                        x="50%"
                        y="50%"
                        textAnchor="middle"
                        dominantBaseline="middle">
                        <tspan
                          x="50%"
                          dy="-8"
                          className="fill-slate-900"
                          fontSize="26"
                          fontWeight="bold">
                          {totalTickets}
                        </tspan>

                        <tspan
                          x="50%"
                          dy="24"
                          className="fill-slate-500"
                          fontSize="12">
                          Total Tickets
                        </tspan>
                      </text>
                    )}
                  />
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Ticket Status Legend */}
          <div className="w-full space-y-5 md:w-1/2">
            {chartLegend.map((item) => (
              <div key={item.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />

                    <span className="text-sm font-medium text-slate-600">
                      {item.name}
                    </span>
                  </div>

                  <span className="text-sm font-semibold text-slate-900">
                    {item.value}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${item.percentage}%`,
                      backgroundColor: item.color,
                    }}
                  />
                </div>
                <p className="text-right text-xs text-slate-400">
                  {`${item.percentage}%`}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

export { TicketStatusChart };
