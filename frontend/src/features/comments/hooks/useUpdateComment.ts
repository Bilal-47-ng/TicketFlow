import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateComment } from "../services/commentService";

type UseUpdateCommentVariables = {
  ticketId: string;
  commentId: string;
  body: string;
};
function useUpdateComment() {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({ ticketId, commentId, body }: UseUpdateCommentVariables) =>
      updateComment(ticketId, commentId, body),

    onSuccess: (_response, variables) =>
      queryClient.invalidateQueries({
        queryKey: ["comments", variables.ticketId],
      }),
  });

  return mutation;
}

export default useUpdateComment;
