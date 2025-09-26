import * as supabaseWeb from "@supabase/supabase-js";
import * as supabaseSsr from "@supabase/ssr";
import config from "../config/config";
import type { Request, Response } from "express";
import type { Database } from "./types";

export function createWebClient() {
  return supabaseWeb.createClient<Database>(
    config.supabaseUrl,
    config.supabaseAnonKey,
  );
}

const supabase = createWebClient();

export function createServerClient(req: Request, res: Response) {
  return supabaseSsr.createServerClient<Database>(
    config.supabaseUrl,
    config.supabaseAnonKey,
    {
      cookies: {
        getAll: async () => {
          const r = Object.entries(req.cookies).map(([name, value]) => ({
            name,
            value,
          }));

          console.log(`Reading Cookies: ${JSON.stringify(r, null, "  ")}`);

          return r;
        },
        setAll: async (cookies) => {
          const r = cookies;

          console.log(`Setting Cookies: ${JSON.stringify(r, null, "  ")}`);

          cookies.forEach(({ name, value, options }) => {
            res.cookie(name, value, options);
          });
        },
      },
    },
  );
}

export default supabase;
