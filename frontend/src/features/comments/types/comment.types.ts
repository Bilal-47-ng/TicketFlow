export type TicketComment = {
  id: string;
  user_id: string;
  ticket_id: string;
  body: string;
  created_at: string;
};

export type CommentsResponse = {
  success: boolean;
  data: TicketComment[];
};

export type CommentResponse = {
  success: boolean;
  data: TicketComment;
};
