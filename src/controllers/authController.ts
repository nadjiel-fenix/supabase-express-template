import httpStatus from "http-status-codes";
import { z } from "zod";
import { SupabaseClient } from "@supabase/supabase-js";
import requestParser from "../middlewares/requestParser";
import type { Request, Response } from "express";

const supabaseSchema = z.instanceof(SupabaseClient, {
  error: "Supabase must be provided",
});

const emailSchema = z
  .email("Invalid email format")
  .min(5, "Email must have 5 or more characters");

const passwordSchema = z
  .string("Password must be provided")
  .min(5, "Password must have 5 or more characters");

const signUpSchema = z.object({
  supabase: supabaseSchema,
  body: z.object({
    email: emailSchema,
    password: passwordSchema,
  }),
});

const signInSchema = z.object({
  supabase: supabaseSchema,
  body: z.object({
    email: emailSchema,
    password: passwordSchema,
  }),
});

const signOutSchema = z.object({
  supabase: supabaseSchema,
});

const refreshTokenSchema = z.object({
  supabase: supabaseSchema,
  body: z.object({
    refresh_token: z.string("Refresh Token must be provided"),
  }),
});

export const signUp = async (req: Request, res: Response) => {
  const {
    body: { email, password },
    supabase,
  } = requestParser(signUpSchema, req);

  const data = await supabase.auth.signUp({ email, password });

  res.status(httpStatus.OK).json(data.data.user);
};

export const signIn = async (req: Request, res: Response) => {
  const {
    body: { email, password },
    supabase,
  } = requestParser(signInSchema, req);

  const data = await supabase.auth.signInWithPassword({ email, password });

  res.status(httpStatus.OK).json(data.data.user);
};

export async function signOut(req: Request, res: Response) {
  const { supabase } = requestParser(signOutSchema, req);

  await supabase.auth.signOut();

  res.status(httpStatus.OK).json(null);
}

export const refreshToken = async (req: Request, res: Response) => {
  const {
    body: { refresh_token },
    supabase,
  } = requestParser(refreshTokenSchema, req);

  const data = await supabase.auth.refreshSession({ refresh_token });

  res.status(httpStatus.OK).json(data.data.user);
};
