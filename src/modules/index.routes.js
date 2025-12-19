import cartRouter from "./cart/cart.routes.js"
import categoryRouter from "./category/category.routes.js"
import productRouter from "./product/product.routes.js"
import authRouter from "./user/user.routes.js"

function bootstrap(app){
    
    app.use("/api/v1/auth",authRouter)
    app.use("/api/v1/product",productRouter)
    app.use("/api/v1/category",categoryRouter)
    app.use("/api/v1/cart",cartRouter)


    
}
export default bootstrap    