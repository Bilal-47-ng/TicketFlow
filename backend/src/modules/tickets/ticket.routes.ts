import { Router } from "express";
import deleteTicketController, {
  createTicketController,
  getAllTicketController,
  getTicketControllerById,
  getTicketCreationHistoryController,
  getTicketStatisticsController,
  updateTicketController,
} from "./ticket.controller.js";
import { requireAuth } from "../../middlewares/auth.middleware.js";

const ticketRouter = Router();
ticketRouter.use(requireAuth);

ticketRouter.get("/", getAllTicketController);
ticketRouter.get("/statistics", getTicketStatisticsController);
ticketRouter.get("/creation-history", getTicketCreationHistoryController);
ticketRouter.get("/:id", getTicketControllerById);
ticketRouter.post("/", createTicketController);
ticketRouter.patch("/:id", updateTicketController);
ticketRouter.delete("/:id", deleteTicketController);

export default ticketRouter;
