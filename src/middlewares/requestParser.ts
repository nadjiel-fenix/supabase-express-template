import z from "zod";
import type { Request } from "express";

/**
 * Helper that takes a `zod` schema and an `express`
 * {@link Request} object and validates it against that schema.
 *
 * @param schema A `zod` schema to use for validation.
 * @param query An `express` {@link Request} to validate.
 * @returns A validated `req` object.
 */
export default function requestParser<Q extends z.ZodObject>(
  schema: Q,
  req: Request,
) {
  const { data, error, success } = schema.safeParse(req);

  if (!success) {
    throw new Error(error.issues.at(0)?.message);
  }

  return data;
}
