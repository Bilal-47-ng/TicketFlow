import { useQueryClient, useMutation } from "@tanstack/react-query";
import type { UpdateTicketInput } from "../types/ticket.types";
import { updateTicket } from "../services/ticketService";

type UpdateTicketVariables = {
  id: string;
  data: UpdateTicketInput;
};

function useUpdateTicket(onSuccess?: () => void) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ data, id }: UpdateTicketVariables) => {
      return updateTicket(data, id);
    },
    onSuccess: (_response, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["ticket", variables.id],
      });
      queryClient.invalidateQueries({
        queryKey: ["tickets"],
      });
      onSuccess?.();
    },
  });

  return mutation;
}

export default useUpdateTicket;
