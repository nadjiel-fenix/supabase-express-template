import { z } from "zod";
import { SupabaseClient } from "@supabase/supabase-js";
import requestParser from "../middlewares/requestParser";
import type { Request, Response, NextFunction } from "express";

const schema = z.object({
  supabase: z.instanceof(SupabaseClient, {
    error: "Supabase must be provided",
  }),
});

export default async function authenticator(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const { supabase } = requestParser(schema, req);

  try {
    const user = await supabase.auth.getUser();

    req.user = user.data.user!;
  } catch (_) {}

  next();
}
