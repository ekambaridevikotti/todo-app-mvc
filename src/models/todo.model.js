import fs from "fs";

const DB_PATH = "./db.json";

export const readTodos = () => {
  const data = fs.readFileSync(DB_PATH, "utf-8");
  const db = JSON.parse(data);
  return db.todos;
};

export const writeTodos = (todos) => {
  fs.writeFileSync(
    DB_PATH,
    JSON.stringify({ todos }, null, 2)
  );
};
