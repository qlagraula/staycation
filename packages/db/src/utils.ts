import { type AnyColumn, SQL, sql } from "drizzle-orm";

export const count = (column?: AnyColumn) => {
  if (column) {
    return sql<number>`count(${column})::int`;
  } else {
    return sql<number>`count(*)::int`;
  }
};

export const average = (column: AnyColumn) => {
  return sql<number | null>`round(avg(${column})::numeric, 1)`;
};

export const percentage = (value: AnyColumn | SQL<number>, total: AnyColumn | SQL<number>) => {
  return sql<number>`
  round(
    (
      (${total} - ${value})
      / ${total}
    )::numeric * 100,
    0
  )::int
`;
};

export const min = (column: AnyColumn) => {
  return sql<number>`min(${column})`;
};
