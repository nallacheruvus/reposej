var express = require("express");
const { retBooks } = require("./databooks");
var router = express.Router();

router.get("/", (req, res) => {
    res.send(JSON.stringify(retBooks()));
});

module.exports = router;