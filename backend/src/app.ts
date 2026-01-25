import { createServer, IncomingMessage, ServerResponse } from "http";
import dotenv from "dotenv";
import mysql, { PoolOptions, RowDataPacket } from 'mysql2/promise';
dotenv.config();

const PORT = process.env.PORT;


const access: PoolOptions = {
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT as string),
};

const conn = mysql.createPool(access);



const server = createServer(
  async (req: IncomingMessage, res: ServerResponse) => {

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") {
      res.writeHead(204);
      res.end();
      return;
    }

    if (req.url === '/users') {
      const result = await conn.query('SELECT * FROM users;');
      res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(
      {
        success: true,
        message: "Users Listed",
        data: {
          users: result[0]
        }
      }
    ));
    } else {
      res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(
      {
        success: true,
        message: "Hello from node Http Server",
        timeStamp: Date.now()
      }
    ));
    }
    
  }
);

server.listen(PORT, async () => {

  await initDB();

  console.log(`Server running at http://localhost:${PORT}`);
});


async function initDB() {
  try {
    await conn.query('BEGIN;');
    await conn.query('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTO_INCREMENT, name TEXT);');
    const [result, _] = await conn.query<RowDataPacket[]>('SELECT * FROM users LIMIT 1;');

    if (result.length === 0) {
      await conn.query("INSERT INTO users (name) VALUES ('bilal'), ('umer');");     
    }
    await conn.query('COMMIT;');
  } catch (error: any) {
    console.log('Error initializing db: ', error.message)
    conn.query('ROLLBACK;')
    throw error;
    
  }
}