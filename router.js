var express = require("express");
const { retLogins } = require("./data");
const { Logins } = require("./logins");
var router = express.Router();

var arr = retLogins();
router.get("/", function (req, res) {
    var aa = JSON.stringify(arr);
    res.send(aa);
});
router.post("/", (req, res) => {
    console.log("Post called");
    res.send(JSON.stringify(arr[1]));
});
router.put("/", (req, res) => {
    console.log("Put called");
    res.send(JSON.stringify(arr[3]));
});
router.delete("/", (req, res) => {
    console.log("Delete called");
    res.send(JSON.stringify(arr[4]));
});
router.get("/:username/:password", (req, res) => {
    const obja = new Logins(req.params.username, req.params.password);
    arr.push(obja);
    res.send(arr);
});
router.get("/test", (req, res) => {
    const ab = req.query;
    console.log(JSON.stringify(ab));
    res.send(JSON.stringify(ab))
});



module.exports = router;