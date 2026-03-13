// Path Module
// 1

const path = require("node:path");

console.log(path.dirname(__dirname));

// 2

console.log(path.basename("/user/files/report.pdf"));

// 3
const obj = { dir: "/folder", name: "app", ext: ".js" };

console.log(path.format(obj));

// 4

console.log(path.extname("/docs/readme.md"));

// 5
console.log(
  path.parse("/home/app/main.js").name,
  path.parse("/home/app/main.js").ext,
);

// 6
console.log(path.isAbsolute("/home/user/file.txt"));

// 7
console.log(path.join("src", "components", "App.js"));

// 8
console.log(path.resolve("./assignment-2.js"));

// 9
console.log(path.join("/folder1", "folder2/file.txt"));

// File System Module
// 10

const fs = require("node:fs");

fs.unlink("file.txt", (err) => {
  if (err) {
    console.error("Error", err);
    return;
  }
  console.log("file.txt is deleted");
});

// 11
try {
  fs.writeFileSync("message.txt", "Hello");
  console.log("Success");
} catch (err) {
  console.error(err);
}

// 12
const EventEmitter = require("node:events");
const emitter = new EventEmitter();

emitter.on("start", (user) => {
  console.log("Welcome event triggered!");
});
emitter.emit("start");

// 13
emitter.on("login", (user) => {
  console.log(`User logged in: ${user}`);
});
emitter.emit("login", "Ahmed");

// 14

try {
  const data = fs.readFileSync("message.txt", "utf8");
  console.log("File content:", data);
} catch (err) {
  console.error("Error:", err);
}

// 15

fs.appendFile("message.txt", "Async save", (err) => {
  if (err) {
    console.error(err);
  }
  console.log("Data Appended");
});

// 16
if (fs.existsSync("message.txt")) {
  console.log("The file Exist");
} else {
  console.log("The file not exist");
}

// 17
const os = require("node:os");

console.log(os.platform());
console.log(os.arch());
