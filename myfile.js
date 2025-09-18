var app = require("express")();
var mysql = new require("mysql");
var con = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "admin",
    database: "soprasept"
});
app.get("/db", (req, res) => {
    con.connect(function () {
        con.query("select * from logins", (err, resa, fields) => {
            res.send(JSON.stringify(resa));
        });
    });
});

app.post("/ins/:username/:password", (req, res) => {
    con.connect(function () {
        // con.query("insert into logins(username,passwords) values ('"+req.params.username+"','"+req.params.password+"')", (err, resa, fields) => {
        //     res.send(JSON.stringify(resa));
        // });
        // con.query("update logins set passwords='" + req.params.password + "' where username='" + req.params.username + "'", (err, resa, fields) => {
        //     res.send(JSON.stringify(resa));
        // });
        con.query("delete from logins  where username='" + req.params.username + "'", (err, resa, fields) => {
            res.send(JSON.stringify(resa));
        });
    });
})
app.listen(3000, () => {
    console.log("Db service is ready");
});





