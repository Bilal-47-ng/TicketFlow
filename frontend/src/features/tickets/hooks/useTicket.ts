import { useQuery } from "@tanstack/react-query";
import { getTicketById } from "../services/ticketService";

function useTicket(id: string | undefined) {
  const query = useQuery({
    queryKey: ["ticket", id],
    queryFn: () => getTicketById(id!),
    enabled: !!id,
  });

  return query;
}

export default useTicket;
