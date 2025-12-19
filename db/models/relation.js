
import { Cart } from "./cart.js";
import { CartItem } from "./cartItem.js";
import { Category } from "./category.js";
import { Product } from "./product.js";
import { User } from "./user.js";

// Category -> Product
Category.hasMany(Product, { foreignKey: 'CategoryId', onDelete: 'CASCADE' });
Product.belongsTo(Category, { foreignKey: 'CategoryId' });

// User -> Cart
User.hasOne(Cart, { foreignKey: { name: "userId", allowNull: false }, onDelete: "CASCADE" });
Cart.belongsTo(User, { foreignKey: { name: "userId", allowNull: false } });

// Cart -> CartItem
Cart.hasMany(CartItem, { foreignKey: { name: "cartId", allowNull: false }, onDelete: "CASCADE" });
CartItem.belongsTo(Cart, { foreignKey: { name: "cartId", allowNull: false } });

// Product -> CartItem
Product.hasMany(CartItem, { foreignKey: { name: "productId", allowNull: false }, onDelete: "CASCADE" });
CartItem.belongsTo(Product, { foreignKey: { name: "productId", allowNull: false } });
