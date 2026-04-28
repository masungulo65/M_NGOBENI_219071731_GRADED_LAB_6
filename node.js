const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));


app.get("/", function(req, res) {
  fs.readFile("protectaccess.html", "utf8", function(err, data) {
    if (err) {
      res.send("Error loading file");
    } else {
      res.send(data);
    }
  });
});

app.post("/protectaccess", function(req, res) {

let name = req.body.name;
let password = req.body.pw;
let id = req.body.IDnumber;

let nameValid = name.trim() !== "" && !/^\d+$/.test(name);

let passwordValid = password.length >= 10 && /[A-Za-z]/.test(password) && /\d/.test(password);

let idValid = /^(\d{3}-?){4}$/.test(id) && !id.includes(".");


let cleanID = id.replace(/[-.]/g, "");
let hiddenPassword = "*".repeat(password.length);

let isValid = nameValid && passwordValid && idValid;

let heading;

if (isValid) {
    heading = "<h1 style='color:green;'>Successful</h1>";
}

else {
    heading = "<h1 style='color:red;'>Access Denied Invalid Data</h1>";
}

let output = heading + "<p>" + name + ", " + hiddenPassword + ", " + cleanID + "</p>";

fs.writeFileSync("accessresults.txt",
    name + ", " + hiddenPassword + ", " + cleanID
);

  res.send(output);
});

app.listen(3000, function() {
  console.log("Server running on port 3000");
});