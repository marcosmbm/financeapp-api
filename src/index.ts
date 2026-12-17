import "dotenv/config";

import cors from "cors";
import express from "express";
import { env } from "./config";
import { router } from "./routes";

const app = express();
const port = env.API_PORT;

app.use(express.json());
app.use(cors());
app.use(router);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
