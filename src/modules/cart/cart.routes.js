// routes/user.js
import express from 'express';
import { addToCart, clearCart, getCart, removeCartItem, updateCartItemQuantity } from './cart.controller.js';
import { protectedRoutes } from '../auth/auth.controller.js';

const cartRouter = express.Router();

cartRouter.route("/")
.post(protectedRoutes,addToCart)
.get(protectedRoutes,getCart)

cartRouter.route("/updateQuantity")
.put(protectedRoutes,updateCartItemQuantity)

cartRouter.route("/removeItem")
.delete(protectedRoutes,removeCartItem)

cartRouter.route("/clearCart")
.delete(protectedRoutes,clearCart)
export default cartRouter;
