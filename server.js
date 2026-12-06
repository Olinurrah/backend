

require("dotenv").config();
const connectDB = require("./config/db");
// product Route add
const productRoutes = require("./routes/productRoutes");

const express = require("express");

const app = express();

// Middlewere
app.use(express.json());

app.use("/products", productRoutes);


// home route
app.get("/", (req, res) => {
    res.send(`Docker Development Mode is Working! `);
});


app.get("/tasks", (req, res) => {
    res.json({
        status: req.query.status,
        limit: req.query.limit
    });
})


app.get("/tasks/:id", (req, res) => {
    res.json({
        taskId: req.params.id
    });
})

app.post("/tasks", (req, res) => {
    res.json({
        message: "Task received",
        data: req.body
    });
})
// error handling middleware
app.use((err, req, res, next) => {
    console.error(err.message);

    const statusCode = err.status || 500;

    res.status(statusCode).json({
        success:false,
        message: err.message || "Internal Server Error"
    })
})

// Connect Database and Start Server


const PORT = process.env.PORT || 3000;
const startServer = async () => {
    await connectDB();

    app.listen(PORT, "0.0.0.0",() => {
        console.log(`Server running on port ${PORT}`)
    })
}
startServer();
