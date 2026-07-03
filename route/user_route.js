import express from "express";
const router = express.Router();

import {createUser, getUser } from "../controller/user.js";

router.post("/create",createUser);
router.get("/get",getUser);


export default router;