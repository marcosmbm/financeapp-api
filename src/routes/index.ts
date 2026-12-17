import { Router } from "express";
import { makeCreateUserController } from "@/factories";

const router = Router();

router.get("/", (_req, res) => {
  return res.json({ message: "Connected" });
});

//USERS
router.post("/users", async (req, res) => {
  const { body, status } = await makeCreateUserController().execute(req);
  return res.status(status).json(body);
});

export { router };
