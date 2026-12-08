import { useState } from "react";
import { Check, X } from "lucide-react";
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
  const [status, setStatus] = useState<TicketStatus>(ticket.status);
  const [priority, setPriority] = useState<TicketPriority>(ticket.priority);

  function handleOnSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    updateMutation.mutate({
      id: ticket.id,
      data: {
        title: title.trim(),
        description: description.trim(),
        status,
        priority,
      },
    });
  }

  const fieldStyles =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50";

  const labelStyles = "mb-1.5 block text-sm font-medium text-slate-600";

  return (
    <>
      <button type="button" onClick={() => {}} className="hidden" />

      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
        <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
          {/* Modal Header */}
          <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-5">
            <div>
              <h2 className="text-xl font-semibold text-slate-800">
                Edit Ticket
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Update the information of this ticket.
              </p>
            </div>

            <button
              type="button"
              onClick={onCancel}
              disabled={updateMutation.isPending}
              className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 disabled:opacity-50">
              <X size={20} />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleOnSubmit} className="flex flex-col gap-4">
            <div>
              <label htmlFor="title" className={labelStyles}>
                Title
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={updateMutation.isPending}
                required
                className={fieldStyles}
              />
            </div>

            <div>
              <label htmlFor="description" className={labelStyles}>
                Description
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={updateMutation.isPending}
                required
                rows={4}
                className={`${fieldStyles} resize-y`}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="status" className={labelStyles}>
                  Status
                </label>
                <select
                  id="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as TicketStatus)}
                  disabled={updateMutation.isPending}
                  className={fieldStyles}>
                  <option value="OPEN">Open</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="RESOLVED">Resolved</option>
                </select>
              </div>

              <div>
                <label htmlFor="priority" className={labelStyles}>
                  Priority
                </label>
                <select
                  id="priority"
                  value={priority}
                  onChange={(e) =>
                    setPriority(e.target.value as TicketPriority)
                  }
                  disabled={updateMutation.isPending}
                  className={fieldStyles}>
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                  <option value="URGENT">Urgent</option>
                </select>
              </div>
            </div>

            {updateMutation.isError && (
              <p className="text-sm font-medium text-rose-600">
                Failed to update ticket. Please try again.
              </p>
            )}

            {updateMutation.isSuccess && (
              <p className="text-sm font-medium text-emerald-600">
                Ticket updated successfully!
              </p>
            )}

            {/* Form Actions */}
            <div className="mt-2 flex justify-end gap-2 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={onCancel}
                disabled={updateMutation.isPending}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50">
                <X size={15} />
                Cancel
              </button>

              <button
                type="submit"
                disabled={
                  updateMutation.isPending ||
                  !title.trim() ||
                  !description.trim()
                }
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50">
                <Check size={15} />
                {updateMutation.isPending ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export { EditTicketForm };
