// routes/user.js
import express from 'express';
import { changeProductStatus, deleteProduct, getAllProducts, getSingleProduct, updateProduct, uploadProductImages } from './product.controller.js';
import { uploadSingleFile } from '../../services/uplode.js';
import { protectedRoutes } from '../auth/auth.controller.js';
const productRouter = express.Router();

productRouter.route("/")
.post(uploadSingleFile("images"),uploadProductImages)
.get(protectedRoutes,getAllProducts);

productRouter.route("/:id")
.get(getSingleProduct)
.patch(uploadSingleFile("images"),updateProduct)
.delete(deleteProduct)

productRouter.route("/status/:id")
.patch(changeProductStatus)

export default productRouter;
