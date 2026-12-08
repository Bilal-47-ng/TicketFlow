import { MessageCircleCheck } from "lucide-react";
import useComments from "../hooks/useComments";

type CommentHeaderProps = {
  ticketId: string;
};
function CommentHeader({ ticketId }: CommentHeaderProps) {
  const { data } = useComments(ticketId);

  const commentsLength = data?.data.length ?? 0;
  return (
    <>
      <div className="flex justify-between">
        <div className="inline-flex gap-2">
          <h2 className="text-lg font-semibold">Comments</h2>
          <MessageCircleCheck className="text-blue-600" />
        </div>
        <p className="rounded-full bg-blue-200 text-blue-600 px-2 py-1">
          {commentsLength}
        </p>
      </div>

      <p className="text-sm text-slate-600">
        The conversation related to this ticket
      </p>
    </>
  );
}

export default CommentHeader;
