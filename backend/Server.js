// imports

import express from "express";
import { fileURLToPath } from "node:url"
import { Listall, Saveall, manageleads,MaintainceManager } from "./Manager/manager.js"

const port = 3000

// config
export const app = express();
app.use(express.json());

// make the backend see the frontend
const Frontfolder = fileURLToPath(new URL("../frontend/", import.meta.url))
app.use(express.static(Frontfolder))

app.use(express.urlencoded({ extended: true }))
// logic

// routes

app.get("/", (req, res) => {
    res.redirect("/pages/landing-page.html");
})

app.get("/Maintaince", (req, res) => {
    res.redirect("/pages/entrada-manutencao.html");
})

// route 2 - post of leads

app.post("/inscrever", async (req, res) => {
    try {
        const lead = await manageleads(req.body);
        res.redirect("/pages/sended.html");
    }
    catch (error) {
        res.redirect("/pages/Error.html");
        console.log("Erro ", error);
    }
})

// functions

// post ------------------------------

app.post("/manutencao", async (req, res) => {
    try {
        const maintaince = await MaintainceManager(req.body);
        res.redirect("/pages/sended.html");
    }
    catch (error) {
        res.redirect("/pages/Error.html");
        console.log("Erro ", error);
    }
})

app.listen(port, () => {
    console.log(`Server running in the port: ${port}`);

})