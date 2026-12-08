import { Router } from "express";
import {
  createCommentController,
  deleteCommentController,
  getCommentController,
  updateCommentController,
} from "./comment.controller.js";

const commentRouter = Router({ mergeParams: true });

commentRouter.get("/", getCommentController);
commentRouter.post("/", createCommentController);
commentRouter.patch("/:commentId", updateCommentController);
commentRouter.delete("/:commentId", deleteCommentController);

export default commentRouter;
