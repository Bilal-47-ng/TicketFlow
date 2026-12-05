import { Link } from "react-router-dom";
import { priorityStyles, statusStyles } from "../constants/ticketStyles";
import type { Ticket } from "../types/ticket.types";

const badgeBaseStyles =
  "inline-flex whitespace-nowrap items-center rounded-full px-2.5 py-1 text-xs font-medium";

type TicketCardProps = Ticket & {
  showDescription?: boolean;
};

function TicketCard({
  title,
  description,
  status,
  priority,
  created_at,
  id,
  showDescription = true,
}: TicketCardProps) {
  return (
    <div className="group rounded-xl border border-slate-200 bg-white p-5  shadow-sm transition-shadow hover:shadow-md space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg min-w-0 truncate font-semibold text-slate-900">
          {title}
        </h2>
        <span className={`${badgeBaseStyles} ${statusStyles[status]}`}>
          {status}
        </span>
      </div>

      <p className="text-sm text-slate-600 line-clamp-2">
        {showDescription && description}
      </p>

      <div className="flex items-center justify-between gap-3">
        <p className={`${badgeBaseStyles} ${priorityStyles[priority]}`}>
          {priority}
        </p>
        <span className="text-xs text-slate-500 whitespace-nowrap">
          {new Date(created_at).toLocaleDateString()}
        </span>
      </div>

      <hr className="my-6 border-slate-200" />

      <Link
        to={`/tickets/${id}`}
        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition-colors hover:text-blue-800">
        View details
        <span className="transition-transform group-hover:translate-x-1">
          →
        </span>
      </Link>
    </div>
  );
}

export default TicketCard;
