import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import useTicket from "../hooks/useTicket";
import { priorityStyles, statusStyles } from "../constants/ticketStyles";
import { EditTicketForm } from "../components/EditTicketForm";
import DeleteTicket from "../components/DeleteTicket";

import CommentForm from "../../comments/components/CommentForm";
import CommentHeader from "../../comments/components/CommentHeader";
import CommentsList from "../../comments/components/CommentsList";

function TicketDetailPage() {
  const [isEditing, setIsEditing] = useState(false);
  const { id } = useParams();

  const { data, isLoading, isError } = useTicket(id);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center text-base text-slate-500">
        Loading...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-screen items-center justify-center text-base text-red-500">
        Failed to load ticket...
      </div>
    );
  }

  const ticket = data?.data;

  if (!ticket) {
    return (
      <div className="flex min-h-screen items-center justify-center text-slate-500">
        Ticket not found.
      </div>
    );
  }

  const createdAt = new Date(ticket.created_at).toLocaleString();
  const updatedAt = new Date(ticket.updated_at).toLocaleString();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        {/* Ticket Header */}
        <section>
          <div className="flex flex-col gap-5">
            <div className="flex justify-between">
              <Link to="/tickets" className="text-blue-600 hover:text-blue-700">
                ← Back to tickets
              </Link>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[ticket.status]}`}>
                {ticket.status}
              </span>
            </div>

            <h1 className="text-lg font-bold text-slate-900">{ticket.title}</h1>

            <p className="text-sm text-slate-500">{ticket.id}</p>
          </div>
        </section>

        <hr className="my-6 border-slate-200" />

        {/* Description */}
        <section className="flex flex-col gap-2">
          <h2 className="text-lg font-semibold text-slate-900">Description</h2>

          <p className="text-sm text-slate-600">{ticket.description}</p>
        </section>

        <hr className="my-6 border-slate-200" />

        {/* Ticket Information */}
        <section className="flex flex-col gap-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Ticket Information
          </h2>

          <div className="flex items-center justify-between">
            <span className="text-slate-700">Priority</span>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityStyles[ticket.priority]}`}>
              {ticket.priority}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-700">Created</span>
            <span className="text-sm font-semibold text-slate-700">
              {createdAt}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-700">Last updated</span>
            <span className="text-sm font-semibold text-slate-700">
              {updatedAt}
            </span>
          </div>
        </section>

        <hr className="my-6 border-slate-200" />

        {/* Actions */}
        <section className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-slate-900">Actions</h2>

          {isEditing ? (
            <EditTicketForm
              ticket={ticket}
              onCancel={() => setIsEditing(false)}
            />
          ) : (
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="flex-1 rounded-full bg-blue-100 px-3 py-2 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-200">
                Edit
              </button>

              <DeleteTicket ticketId={ticket.id} />
            </div>
          )}
        </section>

        <hr className="my-6 border-slate-200" />

        {/* Comments */}
        <section className="flex flex-col gap-6">
          <CommentHeader ticketId={ticket.id} />

          <CommentsList ticketId={ticket.id} />

          <hr className="border-slate-200" />

          <CommentForm ticket={ticket} />
        </section>
      </div>
    </div>
  );
}

export default TicketDetailPage;
