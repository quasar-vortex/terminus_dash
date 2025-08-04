import dotenv from "dotenv";
dotenv.config();

// Token Info
export const JWT_ACCESS_SECRET = String(process.env.JWT_ACCESS_SECRET);
export const JWT_REFRESH_SECRET = String(process.env.JWT_REFRESH_SECRET);
export const JWT_ACCESS_EXPIRE_HOURS = String(
  process.env.JWT_ACCESS_EXPIRE_HOURS
);
export const JWT_REFRESH_EXPIRE_HOURS = String(
  process.env.JWT_REFRESH_EXPIRE_HOURS
);

// Express info
export const NODE_ENV = process.env.NODE_ENV as "production" | "development";
export const API_SERVER_PORT = Number(process.env.API_SERVER_PORT);
