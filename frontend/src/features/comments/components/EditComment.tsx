import { useState } from "react";
import { Check, Pencil, X } from "lucide-react";
import useUpdateComment from "../hooks/useUpdateComment";

type EditCommentProps = {
  ticketId: string;
  commentId: string;
  initialBody: string;
};

function EditComment({ ticketId, commentId, initialBody }: EditCommentProps) {
  const [body, setBody] = useState(initialBody);
  const [showEditForm, setShowEditForm] = useState(false);

  const { mutate, isPending, isError } = useUpdateComment();

  function handleEdit() {
    setBody(initialBody);
    setShowEditForm(true);
  }

  function handleCancel() {
    setBody(initialBody);
    setShowEditForm(false);
  }

  function handleOnSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const trimmedBody = body.trim();

    if (!trimmedBody || trimmedBody === initialBody.trim()) return;

    mutate(
      {
        ticketId,
        commentId,
        body: trimmedBody,
      },
      {
        onSuccess: () => {
          setShowEditForm(false);
        },
      },
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={handleEdit}
        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50">
        <Pencil size={15} />
        Edit
      </button>

      {showEditForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-800">
                  Edit comment
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Update your comment below.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCancel}
                disabled={isPending}
                className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 disabled:opacity-50">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleOnSubmit} className="flex flex-col gap-4">
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                disabled={isPending}
                required
                rows={5}
                className="w-full resize-y rounded-lg border border-slate-200 bg-white p-3 text-sm leading-6 text-slate-700 outline-none transition-colors focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
              />

              {isError && (
                <p className="text-sm font-medium text-rose-600">
                  Failed to update comment. Please try again.
                </p>
              )}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={isPending}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-50">
                  <X size={15} />
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={
                    isPending ||
                    !body.trim() ||
                    body.trim() === initialBody.trim()
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50">
                  <Check size={15} />
                  {isPending ? "Saving..." : "Save changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default EditComment;
