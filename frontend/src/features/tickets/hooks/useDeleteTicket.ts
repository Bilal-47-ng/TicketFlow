import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTicket } from "../services/ticketService";

function useDeleteTicket() {
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationFn: (id: string) => {
      return deleteTicket(id);
    },
    onSuccess(_response, id) {
      queryClient.invalidateQueries({
        queryKey: ["tickets"],
      });

      queryClient.removeQueries({
        queryKey: ["ticket", id],
      });
    },
  });
  return mutation;
}

export default useDeleteTicket;
