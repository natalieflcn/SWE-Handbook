import type { Request } from "express";

export interface ListOptions<Sort extends string> {
  query: string;
  sort: Sort;
  direction: "asc" | "desc";
}

// Reads ?query=&sort=&direction= from a list's URL. `sorts` are the ways
// that list can be sorted, its default first: ["name", "sets"] for
// subjects. Anything unexpected falls back to the default sort, ascending,
// unsearched.
export function readListOptions<Sort extends string>(
  { query, sort, direction }: Request["query"],
  sorts: readonly [Sort, ...Sort[]],
): ListOptions<Sort> {
  return {
    query: typeof query === "string" ? query.trim() : "",
    sort: sorts.find((name) => name === sort) ?? sorts[0],
    direction: direction === "desc" ? "desc" : "asc",
  };
}
