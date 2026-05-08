const app = require("./src/app");

const connectDB = require("./src/db/db");

const PORT = 5000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server Running on port ${PORT} http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Databass connection failed: ", error);
    process.exit(1);
  }
};
startServer();
