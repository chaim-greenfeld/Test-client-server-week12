
import fs from 'fs/promises';
import csv from 'async-csv';
import { fileURLToPath } from 'url';
import path from 'path';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const CSV_PATH = path.join(dirname, '..', 'data', 'terrorData.csv');


export const readData = async (req, res) => {
    try {

        const csvString = await fs.readFile(CSV_PATH, 'utf-8');
        const rows = await csv.parse(csvString , { columns: true });
        res.status(200).json(rows)

    }catch(err) {
        res.status(404).json({error: err})
    }
}