import { Ticket, CircleDot, Clock, CheckCircle2 } from "lucide-react";
import useTicketStatistics from "../hooks/useTicketStatistics";
import useTickets from "../../tickets/hooks/useTickets";
import { Link } from "react-router-dom";
import TicketCard from "../../tickets/components/TicketCard";

import useTicketCreationHistory from "../../tickets/hooks/useTicketCreationHistory";
import { StatisticsCards } from "../components/StatisticsCards";
import { TicketStatusChart } from "../components/TicketStatusChart";
import { TicketCreationChart } from "../components/TicketCreationChart";
function Dashboard() {
  const {
    data: statisticsData,
    isLoading: statisticsLoading,
    isError: statisticsError,
  } = useTicketStatistics();

  const {
    data: ticketData,
    isLoading: ticketLoading,
    isError: ticketError,
  } = useTickets(1, 5);

  const {
    data: creationHistoryData,
    isLoading: creationHistoryLoading,
    isError: creationHistoryError,
  } = useTicketCreationHistory();

  const tickets = ticketData?.data ?? [];
  const historyData = creationHistoryData?.data ?? [];

  const statistics = [
    {
      title: "All Tickets",
      value: statisticsData?.data.total ?? 0,
      icon: Ticket,
      iconStyle: "bg-blue-50 text-blue-600",
    },
    {
      title: "Open",
      value: statisticsData?.data.open ?? 0,
      icon: CircleDot,
      iconStyle: "bg-amber-50 text-amber-600",
    },
    {
      title: "In Progress",
      value: statisticsData?.data.in_progress ?? 0,
      icon: Clock,
      iconStyle: "bg-violet-50 text-violet-600",
    },
    {
      title: "Resolved",
      value: statisticsData?.data.resolved ?? 0,
      icon: CheckCircle2,
      iconStyle: "bg-emerald-50 text-emerald-600",
    },
  ];

  const chartData = [
    {
      name: "Open",
      value: statisticsData?.data.open ?? 0,
      color: "#F59E0B",
    },

    {
      name: "In Progress",
      value: statisticsData?.data.in_progress ?? 0,
      color: "#8B5CF6",
    },
    {
      name: "Resolved",
      value: statisticsData?.data.resolved ?? 0,
      color: "#10B981",
    },
  ];

  // Calculate the percentage of each ticket status

  const totalTickets = statisticsData?.data.total ?? 0;

  const chartLegend = chartData.map((item) => ({
    ...item,
    percentage:
      totalTickets > 0 ? Math.round((item.value / totalTickets) * 100) : 0,
  }));

  const noTickets = historyData.every((item) => item.count === 0);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <section>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">
          Here's an overview of your support tickets.
        </p>
      </section>

      {/* Statistics Cards */}

      <StatisticsCards
        statistics={statistics}
        isLoading={statisticsLoading}
        isError={statisticsError}
      />

      {/* Error State */}
      {statisticsError && (
        <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          Failed to load ticket statistics. Please try again.
        </p>
      )}

      {/*  */}

      <TicketCreationChart
        data={historyData}
        isLoading={creationHistoryLoading}
        isError={creationHistoryError}
        noTickets={noTickets}
      />

      {/* Ticket Status Analytics */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Ticket Status Analytics
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Distribution of your tickets by status.
          </p>
        </div>

        {/* Chart and Legend Layout */}

        <TicketStatusChart
          chart={chartData}
          chartLegend={chartLegend}
          isLoading={statisticsLoading}
          isError={statisticsError}
          totalTickets={totalTickets}
        />
      </section>

      <main className="flex flex-col space-y-2 gap-3">
        <div className="flex justify-between gap-2">
          <h2>Ticket List</h2>
          <Link to="/tickets" className="text-blue-600">
            View All
          </Link>
        </div>
        <section>
          {ticketLoading ? (
            <p className="rounded-lg bg-white p-6 text-center text-sm text-slate-500">
              Loading tickets...
            </p>
          ) : ticketError ? (
            <p className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              Failed to load tickets. Please try again.
            </p>
          ) : tickets.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-12 text-center">
              <Ticket size={36} className="text-slate-400" />
              <h2 className="font-semibold text-slate-800">No tickets yet</h2>
              <p className="text-sm text-slate-500">
                Create your first ticket to get started
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {tickets.map((ticket) => (
                <TicketCard
                  key={ticket.id}
                  {...ticket}
                  showDescription={false}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
