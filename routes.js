import express from "express";
import homeController from "./src/controller/homeController.js";
import contatoController from "./src/controller/contatoController.js";
const routes = express.Router();


routes.get("/", homeController.paginaInicial);
routes.post("/", homeController.trataPost);
routes.get("/contato", contatoController);

export default routes;
