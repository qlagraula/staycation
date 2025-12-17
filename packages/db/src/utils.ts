import { type AnyColumn, sql } from "drizzle-orm";

export const count = (column?: AnyColumn) => {
  if (column) {
    return sql<number>`cast(count(${column}) as integer)`;
  } else {
    return sql<number>`cast(count(*) as integer)`;
  }
};

export const average = (column: AnyColumn) => {
  return sql<number | null>`round(avg(${column})::numeric, 1)`;
};
