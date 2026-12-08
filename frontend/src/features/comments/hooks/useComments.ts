import { useQuery } from "@tanstack/react-query";
import { getComments } from "../services/commentService";

function useComments(ticketId: string) {
  const query = useQuery({
    queryKey: ["comments", ticketId],
    queryFn: () => getComments(ticketId),
  });

  return query;
}

export default useComments;
