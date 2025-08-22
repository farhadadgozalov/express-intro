// ExpressJS import
const express = require("express");
const app = express();

// JSON dataları oxumaq üçün middleware
app.use(express.json());

// GET sorğusu
app.get("/hello", (req, res) => {
    res.send("Salam, bu GET request-dir!");
});

// POST sorğusu
app.post("/hello", (req, res) => {
    const data = req.body; // ThunderClient-dən göndərilən JSON
    res.json({
        message: "POST request alındı!",
        receivedData: data
    });
});

// Server portu
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`✅ Server http://localhost:${PORT} ünvanında işləyir`);
});
