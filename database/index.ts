import dotenv from "dotenv"
import { Sequelize } from "sequelize";

dotenv.config()

const sequelize = new Sequelize({
  database: process.env.DB_NAME as string,
  username: process.env.DB_USER as string,
  password: process.env.DB_PASSWORD || "",
  host: process.env.DB_HOST as string,
  port: Number(process.env.DB_PORT) || 5432,
  dialect: "postgres"
})

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected successfully!");
  } catch (error) {
    console.error("Database connection failed:", error);
    throw error;
  }
};


const migrate = async (): Promise<void> => {
  try {
    await sequelize.query(`
      CREATE TABLE IF NOT EXISTS todos (
        id SERIAL PRIMARY KEY,
        title VARCHAR(500) NOT NULL,
        description TEXT,
        due_date TIMESTAMP,
        status VARCHAR(500) NOT NULL,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `);
    
  } catch (error) {
    console.error("Migration failed:", error);
    throw error;
  }
  
};

export default sequelize;