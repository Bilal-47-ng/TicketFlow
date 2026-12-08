import { useState } from "react";
import { Trash2, X, AlertTriangle } from "lucide-react";
import useDeleteComment from "../hooks/useDeleteComment";

type DeleteCommentProps = {
  ticketId: string;
  commentId: string;
};

function DeleteComment({ ticketId, commentId }: DeleteCommentProps) {
  const [showConfirm, setShowConfirm] = useState(false);

  const { mutate, isPending, isError } = useDeleteComment();

  function handleDelete() {
    mutate(
      { ticketId, commentId },
      {
        onSuccess: () => setShowConfirm(false),
      },
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowConfirm(true)}
        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50">
        <Trash2 size={15} />
        Delete
      </button>

      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-50 text-rose-600">
                <AlertTriangle size={22} />
              </div>

              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                disabled={isPending}
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <h3 className="text-lg font-semibold text-slate-800">
              Delete comment?
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Are you sure you want to delete this comment? This action cannot
              be undone.
            </p>

            {isError && (
              <p className="mt-3 text-sm font-medium text-rose-600">
                Failed to delete comment. Please try again.
              </p>
            )}

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                disabled={isPending}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50">
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={isPending}
                className="inline-flex items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-50">
                <Trash2 size={15} />
                {isPending ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default DeleteComment;
