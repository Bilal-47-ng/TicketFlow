import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteComment } from "../services/commentService";

type UseDeleteCommentVariables = {
  ticketId: string;
  commentId: string;
};

function useDeleteComment() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ ticketId, commentId }: UseDeleteCommentVariables) =>
      deleteComment(ticketId, commentId),
    onSuccess: (_response, variables) =>
      queryClient.invalidateQueries({
        queryKey: ["comments", variables.ticketId],
      }),
  });

  return mutation;
}

export default useDeleteComment;
