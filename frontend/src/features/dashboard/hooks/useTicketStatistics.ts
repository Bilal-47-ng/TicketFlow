import { useQuery } from "@tanstack/react-query";
import { getTicketStatistics } from "../../tickets/services/ticketService";

function useTicketStatistics() {
  const query = useQuery({
    queryKey: ["ticketStatistics"],
    queryFn: getTicketStatistics,
  });

  return query;
}

export default useTicketStatistics;
