import express from 'express'
import AppDataSource from './datasource'
import authRouter from './routes/auth.routes'
import { errorHandler } from './middleware/errorHandler'
import productRouter from './routes/product.routes'
import { sessionStore, SessionStore } from './utils/sessionStore'
import { validateUser } from './middleware/auth.middleware'
import cookieParser from 'cookie-parser'
import cartRouter from './routes/cart.routes'


AppDataSource.initialize()
    .then(() => {
        const app = express()
        app.use(express.json())
        app.use(express.urlencoded({extended:true}))
        app.use(cookieParser())
        app.use("/auth",authRouter)
        app.use("/product",validateUser,productRouter)

        app.use("/cart",cartRouter)
        // sessionStore.lockUser(2)

        console.log(sessionStore.sessions)
       for (const [jti, info] of sessionStore.sessions) {
  console.log(`Session ID: ${jti}`);
  console.log(`User ID: ${info.userId}`);
}
        // console.log("user")
        app.use(errorHandler)
        app.listen(3000, () => console.log("http://localhost:3000"))
    })
    

// npx typeorm-ts-node-commonjs migration:generate ./src/migrations/(migrationName) -d ./src/datasource.ts
// npx typeorm-ts-node-commonjs migration:run -d ./src/datasource.ts