import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { pinoHttp } from "pino-http";

const app = express();
app.use(pinoHttp({ logger }));
const main = async () => {
  try {
  } catch (error) {}
};
