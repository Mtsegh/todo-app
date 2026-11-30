import { TodoApp } from "./app.js";
const appRoot = document.querySelector("#app");
if (!appRoot)
    throw new Error("The application root (#app) was not found.");
new TodoApp(appRoot).start();
