import { useQuery } from "@tanstack/react-query";
import { getTicketCreationHistory } from "../services/ticketService";

function useTicketCreationHistory() {
  const query = useQuery({
    queryKey: ["Ticket-creation-history"],
    queryFn: getTicketCreationHistory,
  });

  return query;
}

export default useTicketCreationHistory;
