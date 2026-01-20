const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", 
  database: "form"
});

// SIGNUP API
app.post("/signup", (req, res) => {
    const sql = "INSERT INTO login (`name`,` email`, `password`) VALUES (?)";
  const values=[
    req.body.name,
    req.body.email,
    req.body.password,
  ]


  db.query(sql, [values], (err,data) => {
    if(err){
      return res.json("error");
    }
    return res.json(data);
  })

});

app.listen(8081, () => {
  console.log("Server running on port 8081");
});
