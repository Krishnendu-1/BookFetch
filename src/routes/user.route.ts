import  Register  from "../Controller/user.controller";
import { Router } from "express";

const router=Router();

router.post("/register",Register);

export default router;