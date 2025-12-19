// routes/user.js
import express from 'express';
import { createCategory, deleteCategory, getAllCategories, getSingleCategory, updateCategory } from './category.controller.js';

const categoryRouter = express.Router();

categoryRouter.route("/")
.post(createCategory)
.get(getAllCategories)

categoryRouter.route("/:id")
.get(getSingleCategory)
.patch(updateCategory)
.delete(deleteCategory)
export default categoryRouter;
