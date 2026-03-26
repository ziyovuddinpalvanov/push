const express = require("express");

const app = express();

app.get("/app", (req, res) => {
    res.send("salom backend");
});

app.listen(3000, () => {
    console.log("server ishlaydimi?!!!");
})