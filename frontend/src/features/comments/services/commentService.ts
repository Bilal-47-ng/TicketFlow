import api from "../../../lib/axios";
import type { CommentResponse, CommentsResponse } from "../types/comment.types";

export async function getComments(ticketId: string): Promise<CommentsResponse> {
  const response = await api.get<CommentsResponse>(
    `/api/tickets/${ticketId}/comments/`,
  );

  return response.data;
}

export async function createComment(
  ticketId: string,
  body: string,
): Promise<CommentResponse> {
  const response = await api.post<CommentResponse>(
    `/api/tickets/${ticketId}/comments`,
    { body },
  );

  return response.data;
}

export async function updateComment(
  ticketId: string,
  commentId: string,
  body: string,
): Promise<CommentResponse> {
  const response = await api.patch<CommentResponse>(
    `/api/tickets/${ticketId}/comments/${commentId}`,
    { body },
  );

  return response.data;
}

export async function deleteComment(
  ticketId: string,
  commentId: string,
): Promise<CommentResponse> {
  const response = await api.delete<CommentResponse>(
    `/api/tickets/${ticketId}/comments/${commentId}`,
  );
  return response.data;
}
