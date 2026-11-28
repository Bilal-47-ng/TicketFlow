import type React from "react";

type StatisticsCardsProps = {
  statistics: {
    title: string;
    value: number;
    icon: React.ElementType;
    iconStyle: string;
  }[];
  isLoading: boolean;
  isError: boolean;
};

function StatisticsCards({
  statistics,
  isLoading,
  isError,
}: StatisticsCardsProps) {
  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {statistics.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.title}</p>
              <p className="mt-2 text-3xl font-bold text-slate-900">
                {isLoading ? "..." : isError ? "-" : stat.value}
              </p>
            </div>

            <span className={`rounded-xl p-3 ${stat.iconStyle}`}>
              <Icon size={22} />
            </span>
          </div>
        );
      })}
    </section>
  );
}
export { StatisticsCards };
