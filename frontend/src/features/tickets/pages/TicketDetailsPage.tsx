import { Link, useNavigate, useParams } from "react-router-dom";
import useTicket from "../hooks/useTicket";
import { priorityStyles, statusStyles } from "../constants/ticketStyles";
import { EditTicketForm } from "../components/EditTicketForm";
import { useState } from "react";
import useDeleteTicket from "../hooks/useDeleteTicket";
import CommentsList from "../../comments/components/commentsList";
import CommentForm from "../../comments/components/CommentForm";
import CommentHeader from "../../comments/components/CommentHeader";

function TicketDetailPage() {
  const [isEditing, setIsEditing] = useState(false);
  const { id } = useParams();
  const { data, isLoading, isError } = useTicket(id);

  const navigate = useNavigate();
  const deleteMutation = useDeleteTicket();

  if (isLoading) {
    return (
      <div className="flex min-h-screen justify-center items-center text-base text-slate-500">
        Loading...
      </div>
    );
  }
  if (isError) {
    return (
      <div className="flex min-h-screen justify-center items-center text-base text-red-500">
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

  function handleOnDelete() {
    const confirmed = window.confirm("Are you sure?");

    if (!ticket) {
      return (
        <div className="flex min-h-screen items-center justify-center text-slate-500">
          Ticket not found.
        </div>
      );
    }
    if (confirmed) {
      deleteMutation.mutate(ticket.id, {
        onSuccess: () => {
          navigate("/tickets");
        },
      });
    }
  }
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <section>
          <div className="flex flex-col gap-5">
            <div className="flex justify-between">
              <Link to="/tickets" className="text-blue-600">
                Back to tickets →
              </Link>
              <p
                className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[ticket.status]}`}>
                {ticket.status}
              </p>
            </div>

            <p className="text-lg font-bold">{ticket.title}</p>

            <p className="text-sm text-slate-500">{ticket.id}</p>
          </div>
        </section>

        <hr className="my-6 border-slate-200" />

        <section className="flex flex-col">
          <h2 className="text-lg font-semibold">Description</h2>
          <p className="text-sm text-slate-600">{ticket.description}</p>
        </section>

        <hr className="my-6 border-slate-200" />

        <section className="flex flex-col gap-5">
          <h2 className="text-lg font-semibold">Ticket Information</h2>
          <div className="flex justify-between">
            <span className="text-slate-700">Priority</span>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${priorityStyles[ticket.priority]}`}>
              {ticket.priority}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-700">Created</span>
            <span className="text-lg font-semibold">{createdAt}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-700">Last updated</span>
            <span className="text-lg font-semibold">{updatedAt}</span>
          </div>
        </section>

        <hr className="my-6 border-slate-200" />

        <section className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold">Actions</h2>

          <div className="w-full">
            {isEditing ? (
              <div>
                <EditTicketForm
                  ticket={ticket}
                  onCancel={() => setIsEditing(false)}
                />
              </div>
            ) : (
              <div className="flex gap-3">
                <button
                  onClick={() => setIsEditing(true)}
                  className=" flex-1 rounded-full bg-blue-100 text-blue-600 px-3 py-2">
                  Edit
                </button>

                <button
                  onClick={handleOnDelete}
                  disabled={deleteMutation.isPending}
                  className="flex-1 rounded-full bg-red-100 text-red-600 px-3 py-2 disabled:opacity-50 disabled:cursor-not-allowed">
                  {deleteMutation.isPending ? "Deleting..." : "Delete"}
                </button>
              </div>
            )}
          </div>
        </section>

        <hr className="my-6 border-slate-200" />

        <section className="flex flex-col gap-6">
          <CommentHeader ticketId={ticket.id} />

          <CommentsList ticketId={ticket.id} />
          <hr className="my-6 border-slate-200" />

          <CommentForm ticket={ticket} />
        </section>
      </div>
      <div className="rounded-lg border-slate-500"></div>
    </div>
  );
}

export default TicketDetailPage;
