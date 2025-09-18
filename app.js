var app = require("express")();
var bodyParser = require("body-parser");
var routera = require("./router");
var routerb = require("./routebooks");
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use("/logins", routera);
app.use("/books", routerb);
app.listen(3000, () => {
    console.log("Service is up!");
});