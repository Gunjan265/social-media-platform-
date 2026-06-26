const fs = require("fs-extra");

async function readData(file) {
    try {
        return await fs.readJson(file);
    } catch {
        return [];
    }
}

async function writeData(file, data) {
    await fs.writeJson(file, data, { spaces: 2 });
}

module.exports = { readData, writeData };