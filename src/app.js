const express = require("express");
const cors = require("cors");

const mangasRouter = require("./routers/mangas.router");

const app = express();

// Disabling the “X-Powered-By” header for security reasons
app.disable("x-powered-by");

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files
app.use("/images", express.static("public/images"));

// Routes
app.use("/mangas", mangasRouter);

module.exports = app;
