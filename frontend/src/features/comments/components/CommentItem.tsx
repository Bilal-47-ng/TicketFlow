import { User } from "lucide-react";
import type { TicketComment } from "../types/comment.types";
import EditComment from "./EditComment";
import DeleteComment from "./DeleteComment";

type CommentItemProps = {
  comment: TicketComment;
  ticketId: string;
};
function CommentItem({ comment, ticketId }: CommentItemProps) {
  const formattedDate = new Date(comment.created_at).toLocaleString();
  return (
    <article className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4">
      {/* Avatar */}
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
        <User size={20} />
      </div>

      {/* Comment content */}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between">
          <p className="text-sm font-semibold text-slate-800">You</p>

          <time
            dateTime={comment.created_at}
            className="rounded-md bg-slate-100 px-2 py-1 text-slate-500">
            {formattedDate}
          </time>
        </div>

        {/* Body */}
        <p className="rounded-lg bg-slate-50 p-3 text-sm leading-6 text-slate-700 whitespace-pre-wrap wrap-break-word">
          {comment.body}
        </p>
      </div>

      <div>
        <EditComment
          ticketId={ticketId}
          commentId={comment.id}
          initialBody={comment.body}
        />

        <DeleteComment ticketId={ticketId} commentId={comment.id} />
      </div>
    </article>
  );
}

export default CommentItem;
