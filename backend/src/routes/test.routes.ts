import { test } from '../controllers/test.controller'
import { Router } from "express";

const router = Router();

router.get("/", test);

export default router;