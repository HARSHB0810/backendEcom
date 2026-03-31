import { DataSource } from "typeorm";
import * as dotenv from "dotenv"

dotenv.config()
const AppDataSource = new DataSource({
   type:process.env.DB_TYPE as "better-sqlite3",
    database:process.env.DB_DATABASE ?? "database.db",
    synchronize:false,
    migrations:[__dirname+"/migrations/*.ts"],
    entities:[__dirname + "/models/**/*.ts"]
})

export default AppDataSource