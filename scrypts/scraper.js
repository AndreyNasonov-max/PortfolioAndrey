const fs = require("fs");

const data = {
  name: "Andrey Nasonov",
  title: "Frontend Developer (Auto Updated)",
  updatedAt: new Date().toISOString()
};

fs.writeFileSync("./public/profile.json", JSON.stringify(data, null, 2));

console.log("Updated profile!");