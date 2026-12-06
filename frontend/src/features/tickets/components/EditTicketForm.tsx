import { useState } from "react";
import type {
  Ticket,
  TicketPriority,
  TicketStatus,
} from "../types/ticket.types";
import useUpdateTicket from "../hooks/useUpdateTicket";

type EditTicketFormProps = {
  ticket: Ticket;
  onCancel: () => void;
};

function EditTicketForm({ ticket, onCancel }: EditTicketFormProps) {
  const updateMutation = useUpdateTicket(onCancel);

  const [title, setTitle] = useState(ticket.title);
  const [description, setDescription] = useState(ticket.description);
  const [status, setStatus] = useState(ticket.status);
  const [priority, setPriority] = useState(ticket.priority);

  function handleOnSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    updateMutation.mutate({
      id: ticket.id,
      data: {
        title,
        description,
        status,
        priority,
      },
    });
  }

  const fieldStyles =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 mb-3";

  const labelStyles = "mb-1.5 block text-sm font-medium text-slate-600";
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 border-b border-slate-100 pb-4">
        <h2 className="text-xl font-bold text-slate-800 pb-4">Edit Ticket</h2>
        <p className="mt-1 text-sm text-slate-500">
          Update the information of this ticket.
        </p>
      </div>

      <form onSubmit={handleOnSubmit}>
        <label htmlFor="title" className={labelStyles}>
          Title
        </label>
        <input
          type="text"
          id="title"
          className={fieldStyles}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label htmlFor="description" className={labelStyles}>
          Description
        </label>
        <textarea
          id="description"
          className={`${fieldStyles} resize-y`}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <div className="grid grid-cols-1  md:grid-cols-2 mb-6">
          <label htmlFor="status" className={labelStyles}>
            Status
          </label>
          <select
            id="status"
            className={fieldStyles}
            value={status}
            onChange={(e) => setStatus(e.target.value as TicketStatus)}>
            <option value="OPEN">Open</option>
            <option value="IN_PROGRESS">In_progress</option>
            <option value="RESOLVED">Resolved</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-3">
          <label htmlFor="priority" className={labelStyles}>
            Priority
          </label>
          <select
            id="priority"
            className={fieldStyles}
            value={priority}
            onChange={(e) => setPriority(e.target.value as TicketPriority)}>
            <option value="LOW">low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="URGENT">Urgent</option>
          </select>
        </div>

        <div className="flex justify-between">
          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="rounded-lg px-2 bg-blue-600 text-white text-lg font-bold">
            {updateMutation.isPending ? "Saving..." : "Save Changes"}
          </button>
          <button
            type="button"
            onClick={onCancel}
            disabled={updateMutation.isPending}
            className="rounded-lg px-2 bg-slate-500 text-sm text-white disabled:opacity-50">
            Cancel
          </button>
        </div>
      </form>
      {updateMutation.isError && (
        <p className="text-sm text-red-600">
          Failed to update ticket. Please try again
        </p>
      )}

      {updateMutation.isSuccess && (
        <p className="text-sm text-green-600">Ticke updated successfully!</p>
      )}
    </div>
  );
}

export { EditTicketForm };
