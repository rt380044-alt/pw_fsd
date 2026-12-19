import express from "express"
import { getUsers } from "../controllers/user.controller";
// Router

const router = express.router();

router.get("/", getUsers);

export default router