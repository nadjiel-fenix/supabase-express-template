import dotenv from "dotenv";

dotenv.config();

interface Config {
  nodeEnv: string;
  url: string;
  port: number;
  cors: string[];
  supabaseUrl: string;
  supabaseAnonKey: string;
  cookieSecret: string;
}

const config: Config = {
  nodeEnv: process.env.NODE_ENV || "development",
  url: process.env.URL || "http://localhost:3000",
  port: Number(process.env.PORT) || 3000,
  cors: process.env.CORS?.split(",") ?? [],
  supabaseUrl: process.env.SUPABASE_URL || "",
  supabaseAnonKey: process.env.SUPABASE_ANON_KEY || "",
  cookieSecret: process.env.COOKIE_SECRET || "",
};

export default config;
