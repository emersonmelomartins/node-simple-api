import { parse } from "csv-parse";
import fs from "node:fs";

const csvPath = new URL("./file.csv", import.meta.url);

var parsedCsv = fs.createReadStream(csvPath).pipe(parse());

let data = [];
for await (const row of parsedCsv) {
  data.push(row);
}

data.shift();
data.forEach((row) => {
  const [title, description] = row[0].split(";");

  const task = JSON.stringify({
    title,
    description,
  });

  fetch("http://localhost:3333/tasks", {
    method: "POST",
    body: task,
  })
    .then((resp) => {
      console.log(`OK - ${task}`);
    })
    .catch((err) => {
      console.log(`ERR - ${task}`);
    });
});
