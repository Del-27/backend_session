import app from "./app.js";

import { env } from "./config/env.js";

import { connectDB } from "./database.js";

const PORT = env.PORT;

const startServer = async () => {
  await connectDB();

  app.listen(Number(PORT), () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
};
startServer();
