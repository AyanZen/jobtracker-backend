import express from "express"
import cors from "cors"

const app = express();

app.use(cors({
    origin: "*",
    credentials: true
}));
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended:  true }));

app.get("/", (req, res) => {
    res.send("Hello World!");
});

export default app;