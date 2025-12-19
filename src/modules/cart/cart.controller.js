import { Cart } from "../../../db/models/cart.js";
import { CartItem } from "../../../db/models/cartItem.js";
import { Product } from "../../../db/models/product.js";


const calculateCartTotals = async (cart) => {
  let totalPrice = 0;

  const cartItems = await CartItem.findAll({
    where: { cartId: cart.id },
    include: [Product],
  });


  const itemsWithTotal = cartItems.map(item => {
    const totalPricePerItem = item.quantity * item.Product.price;
    totalPrice += totalPricePerItem;
    return {
      id: item.id,
      productId: item.Product.id,
      name: item.Product.name,
      price: item.Product.price,
      quantity: item.quantity,
      totalPricePerItem
    };
  });

  return {
    items: itemsWithTotal,
    totalPrice,
    totalPriceAfterDiscount: totalPrice 
  };
};

export const addToCart = async (req, res) => {
  try {
    const userId = req.user.id; 
    const { productId, quantity } = req.body;

    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    let cart = await Cart.findOne({ where: { userId } });
    if (!cart) {
      cart = await Cart.create({ userId });
    }

    let cartItem = await CartItem.findOne({
      where: { cartId: cart.id, productId: productId },
    });

    if (cartItem) {
      cartItem.quantity += quantity || 1; 
      await cartItem.save();
    } else {
      cartItem = await CartItem.create({
        cartId: cart.id,
        productId: productId,
        quantity: quantity || 1,
      });
    }


    const cartTotals = await calculateCartTotals(cart);

    res.status(200).json({ success: true, cart: cartTotals });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, error: err.message });
  }
};


// =========================================================================

export const getCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const cart = await Cart.findOne({
      where: { userId },
      include: [
        {
          model: CartItem,
          include: [Product],
        },
      ],
    });

    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart is empty" });
    }


    let totalPrice = 0;
    const items = cart.CartItems.map(item => {
      const totalPricePerItem = item.quantity * item.Product.price;
      totalPrice += totalPricePerItem;
      return {
        id: item.id,
        productId: item.Product.id,
        name: item.Product.name,
        description: item.Product.description,
        image: item.Product.image,
        price: item.Product.price,
        quantity: item.quantity,
        totalPricePerItem
      };
    });

    res.status(200).json({
      success: true,
      cart: {
        id: cart.id,
        userId: cart.userId,
        items,
        totalPrice,
      }
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// =========================================================================

export const updateCartItemQuantity = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, quantity } = req.body;

    const cart = await Cart.findOne({ where: { userId } });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    const cartItem = await CartItem.findOne({ where: { cartId: cart.id, productId } });
    if (!cartItem) return res.status(404).json({ success: false, message: "Product not in cart" });

    cartItem.quantity = quantity;
    await cartItem.save();

    res.status(200).json({ success: true, cartItem });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, error: err.message });
  }
};


// =========================================================================

export const removeCartItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId } = req.body;

    const cart = await Cart.findOne({ where: { userId } });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    const cartItem = await CartItem.findOne({ where: { cartId: cart.id, productId } });
    if (!cartItem) return res.status(404).json({ success: false, message: "Product not in cart" });

    await cartItem.destroy();

    // جلب جميع العناصر بعد الحذف
    const cartItems = await CartItem.findAll({ 
      where: { cartId: cart.id }, 
      include: [Product] 
    });

    // حساب السعر الكلي بعد الحذف
    let total = 0;
    cartItems.forEach(item => total += item.quantity * item.Product.price);
    cart.totalPrice = total;
    await cart.save();

    res.status(200).json({ 
      success: true, 
      message: "Product removed from cart", 
      cartItems, 
      totalPrice: cart.totalPrice 
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// =========================================================================

export const clearCart = async (req, res) => {
  try {
    const userId = req.user.id;

    const cart = await Cart.findOne({ where: { userId } });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    await CartItem.destroy({ where: { cartId: cart.id } });

    cart.totalPrice = 0;
    await cart.save();

    res.status(200).json({ success: true, message: "Cart cleared", totalPrice: cart.totalPrice });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, error: err.message });
  }
};