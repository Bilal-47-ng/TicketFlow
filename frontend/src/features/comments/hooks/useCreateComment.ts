import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createComment } from "../services/commentService";

type CreateCommentVariables = {
  ticketId: string;
  body: string;
};

function useCreateComment() {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: ({ ticketId, body }: CreateCommentVariables) =>
      createComment(ticketId, body),

    onSuccess: (_data, variables) =>
      queryClient.invalidateQueries({
        queryKey: ["comments", variables.ticketId],
      }),
  });

  return mutation;
}

export default useCreateComment;
