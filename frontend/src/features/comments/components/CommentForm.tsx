import React, { useState } from "react";
import useCreateComment from "../hooks/useCreateComment";
import type { Ticket } from "../../tickets/types/ticket.types";

type CommentFormProps = {
  ticket: Ticket;
};
function CommentForm({ ticket }: CommentFormProps) {
  const { mutate, isPending, isError, isSuccess } = useCreateComment();
  const [body, setBody] = useState("");

  function handleOnSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!body.trim()) return;

    mutate(
      {
        ticketId: ticket.id,
        body,
      },
      { onSuccess: () => setBody("") },
    );
  }
  return (
    <form
      onSubmit={handleOnSubmit}
      className="flex flex-col gap-3 rounded-lg bg-slate-50 p-6 ">
      <label htmlFor="comment-body" className="text-lg font-bold">
        Add a comment
      </label>
      <textarea
        id="comment-body"
        value={body}
        disabled={isPending}
        required
        placeholder="write your comment..."
        onChange={(e) => setBody(e.target.value)}
        className="min-h-28 rounded-lg border border-slate-200 bg-white p-3 text-sm focus:border-blue-500 focus:ring-2 focus:outline-none focus:ring-blue-100"
      />

      {isError && (
        <p className="text-center text-xs font-medium text-rose-600">
          Failed to create comment
        </p>
      )}
      <button
        type="submit"
        disabled={isPending || !body.trim()}
        className="self-end rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed">
        {isPending ? "Sending..." : "Send comment"}
      </button>

      {isSuccess && <p>Comment created successfully!</p>}
    </form>
  );
}

export default CommentForm;
