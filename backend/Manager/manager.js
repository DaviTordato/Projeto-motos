import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';

// config
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const leadsTable = path.join(__dirname, "..", "BD", "List_leads.json")
const maintaincetable = path.join(__dirname, "..", "BD", "List_Maintaince.json")

// logic

export async function Listall(table) {
    if (table == "leadsTable"){
    const content = await fs.readFile(leadsTable, 'utf-8');
    return JSON.parse(content);
    }
    if (table == "Maintaince"){
    const content = await fs.readFile(maintaincetable, 'utf-8');
    return JSON.parse(content);
    }
}

export async function Saveall(param, table) {
    if (table == "leadsTable"){
    await fs.writeFile(leadsTable, JSON.stringify(param, null, 2), 'utf-8')
    }
    if (table == "Maintaince"){
    await fs.writeFile(maintaincetable, JSON.stringify(param, null, 2), 'utf-8')
    }
}

// leads
export async function manageleads(data) {
    const leads = await Listall("leadsTable")
    const lead = {
        nome: data.nome,
        email: data.email
    };

    leads.push(lead)
    await Saveall(leads, "leadsTable");
    return lead;
}

export async function MaintainceManager(data) {
    const content = await fs.readFile(maintaincetable, "utf-8")
    const mainteinces = JSON.parse(content)
    const mainteince = {
        id: randomUUID(),
        nome: data.nome,
        email: data.email,
        telefone: data.telefone,
        modelo: data.modelo,
        data_entrada: data.data_entrada,
        descricao: data.descricao
    }
    mainteinces.push(mainteince)
    Saveall(mainteinces, "Maintaince")
    return mainteince;
}

// functions