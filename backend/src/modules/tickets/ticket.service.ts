import { pool } from "../../config/db.js";
import {
  Ticket,
  TicketFilters,
  TicketStatistics,
  TicketUpdateInput,
} from "../../types/ticket.js";

type TicketResult = {
  tickets: Ticket[];
  total: number;
};

const allowedColumns = {
  title: "title",
  description: "description",
  status: "status",
  priority: "priority",
} as const;

type AllowedUpdateField = keyof typeof allowedColumns;

function isAllowedUpdateField(key: string): key is AllowedUpdateField {
  return Object.hasOwn(allowedColumns, key);
}

export async function getAllTickets(
  userId: string,
  filters: TicketFilters = {},
  page: number = 1,
  limit: number = 10,
): Promise<TicketResult> {
  const conditions: string[] = ["user_id = $1"];
  const filterValues: (Ticket["status"] | Ticket["priority"] | string)[] = [
    userId,
  ];

  // 1.Build filters
  if (filters.status !== undefined) {
    filterValues.push(filters.status);
    conditions.push(`status = $${filterValues.length}`);
  }
  if (filters.priority !== undefined) {
    filterValues.push(filters.priority);
    conditions.push(`priority = $${filterValues.length}`);
  }

  const search = filters.search?.trim();

  if (search) {
    filterValues.push(`%${search}%`);
    const searchIndex = filterValues.length;
    conditions.push(
      `(title ILIKE $${searchIndex} OR description ILIKE $${searchIndex})`,
    );
  }

  // Build WHERE clause
  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  // 3. Pagination
  const offset = (page - 1) * limit;
  const limitIndex = filterValues.length + 1;
  const offsetIndex = filterValues.length + 2;
  const ticketValues = [...filterValues, limit, offset];

  // Execute queries
  const [ticketsResult, countResult] = await Promise.all([
    pool.query<Ticket>(
      `
    SELECT *
    FROM tickets
    ${whereClause}
    ORDER BY created_at DESC, id DESC
    LIMIT $${limitIndex}
    OFFSET $${offsetIndex}
    `,
      ticketValues,
    ),

    pool.query<{ total: string }>(
      `
      SELECT COUNT(*) AS total
      FROM tickets
      ${whereClause}
      `,
      filterValues,
    ),
  ]);

  return {
    tickets: ticketsResult.rows,
    total: Number(countResult.rows[0].total ?? 0),
  };
}

export async function getTicketById(
  id: string,
  userId: string,
): Promise<Ticket | undefined> {
  const result = await pool.query<Ticket>(
    `
        SELECT * FROM tickets
        WHERE id = $1 AND user_id = $2
        `,
    [id, userId],
  );

  return result.rows[0];
}

export async function createTicket(
  userId: string,
  title: string,
  description: string,
): Promise<Ticket> {
  const result = await pool.query<Ticket>(
    `
    INSERT INTO tickets (user_id, title, description)
    VALUES ($1, $2, $3)
    RETURNING id, user_id, title, description, priority, status, created_at, updated_at
    `,
    [userId, title, description],
  );

  const ticket = result.rows[0];

  if (!ticket) {
    throw new Error("Ticket was not returned after creation");
  }
  return ticket;
}

export async function updateTicket(
  id: string,
  userId: string,
  updates: TicketUpdateInput,
): Promise<Ticket | undefined> {
  const fields = Object.entries(updates);

  if (fields.length === 0) {
    return undefined;
  }

  // Validare all keys before building the sql statement.
  const validatedFields = fields.map(([key, value]) => {
    if (!isAllowedUpdateField(key)) {
      throw new Error(`Invalid ticket update field: ${key}`);
    }

    return { key, value };
  });

  const values: unknown[] = [];

  const setClauses = validatedFields.map(({ key, value }, index) => {
    const column = allowedColumns[key];
    values.push(value);

    return `${column} = $${index + 1}`;
  });

  values.push(id);
  values.push(userId);

  const result = await pool.query<Ticket>(
    `
    UPDATE tickets
    SET ${setClauses.join(", ")}, updated_at = NOW()
    WHERE id = $${values.length - 1} AND user_id = $${values.length}
    RETURNING *
    `,
    values,
  );

  return result.rows[0];
}

export async function deleteTicket(
  id: string,
  userId: string,
): Promise<Ticket | undefined> {
  const result = await pool.query(
    `
    DELETE FROM tickets
    WHERE id = $1 AND user_id = $2
    RETURNING *
    `,
    [id, userId],
  );

  return result.rows[0];
}

export async function getTicketStatistics(
  userId: string,
): Promise<TicketStatistics> {
  const result = await pool.query<{
    total: string;
    open: string;
    in_progress: string;
    resolved: string;
  }>(
    `
    SELECT
      COUNT(*) AS total,
      COUNT(*) FILTER (WHERE status = 'OPEN') AS open,
      COUNT(*) FILTER (WHERE status = 'IN_PROGRESS') AS in_progress,
      COUNT(*) FILTER (WHERE status = 'RESOLVED') AS resolved
    FROM tickets
    WHERE user_id = $1
    `,
    [userId],
  );

  return {
    total: Number(result.rows[0].total),
    open: Number(result.rows[0].open),
    in_progress: Number(result.rows[0].in_progress),
    resolved: Number(result.rows[0].resolved),
  };
}

export async function getTicketCreationHistory(
  userId: string,
): Promise<{ date: string; count: number }[]> {
  const result = await pool.query<{ date: string; count: number }>(
    `
    WITH days AS (
      SELECT generate_series(
      CURRENT_DATE - INTERVAL '29 days',
      CURRENT_DATE,
      INTERVAL '1 day'
      )::date AS day
    )

    SELECT
      TO_CHAR(days.day, 'YYYY-MM-DD') AS date,
      COUNT(t.id)::int AS count
    FROM days
    LEFT JOIN tickets t
      ON t.user_id = $1
      AND t.created_at >= days.day
      AND t.created_at < days.day + INTERVAL '1 day'
    GROUP BY days.day
    ORDER BY days.day
    `,
    [userId],
  );

  return result.rows;
}
