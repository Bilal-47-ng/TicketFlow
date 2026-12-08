import useComments from "../hooks/useComments";
import CommentItem from "./CommentItem";

type commentsListProps = {
  ticketId: string;
};
function CommentsList({ ticketId }: commentsListProps) {
  const { data, isError, isLoading } = useComments(ticketId);

  if (isLoading) {
    return <p className="text-slate-600">Loading...</p>;
  }

  if (isError) {
    return <p className="text-red-600">Failed to load comments</p>;
  }

  const comments = data?.data;
  if (!comments || comments.length === 0) {
    return <p className="text-sm text-slate-400">No comments yet!</p>;
  }
  return (
    <div className="flex flex-col gap-2">
      {comments.map((comment) => (
        <CommentItem key={comment.id} comment={comment} ticketId={ticketId} />
      ))}
    </div>
  );
}

export default CommentsList;
