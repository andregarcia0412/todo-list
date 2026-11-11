import "dotenv/config";
import express from "express";

const app = express();
const port = process.env.PORT;

app.use(express.json());

app.get("/", (_, res) => {
  res.json({
    status: "ok",
  });
});

app.listen(port, () => {
  console.log(`🚀 Service running on port ${port}`);
});
