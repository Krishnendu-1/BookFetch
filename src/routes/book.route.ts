import { Router } from "express";
import { createBook, DeleteBook, findBook, UpdateBook, getAllBooks } from "../Controller/book.controller";

const router= Router();

router.post("/createBook",createBook)
router.patch("/UpdateBook",UpdateBook)
router.delete("/DeleteBook",DeleteBook)
router.get("/FindBookByID/:id",findBook)
router.get('/getAllBooks',getAllBooks);


export default router;