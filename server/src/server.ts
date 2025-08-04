import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { pinoHttp } from "pino-http";
import config from "./config";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(pinoHttp({ logger: config.logger }));

const main = async () => {
  try {
    await config.prisma.$connect();
    app.listen(process.env.PORT || 3000, () => {
      config.logger.info(
        `Server is running on port ${process.env.PORT || 3000}`
      );
    });
  } catch (error) {
    config.logger.error("Failed to connect to the database", error);
    process.exit(1);
  }
};

main().catch((error) => {
  config.logger.error("An error occurred while starting the server", error);
  process.exit(1);
});

export default app;
