import fs from "fs";

const FILE_NAME = "data/equipment.json";

// Read equipment
export function readEquipment() {
    if (!fs.existsSync(FILE_NAME)) {
        return [];
    }

    const data = fs.readFileSync(FILE_NAME, "utf8");

    return data ? JSON.parse(data) : [];
}

// Save equipment
export function saveEquipment(equipment) {
    fs.writeFileSync(
        FILE_NAME,
        JSON.stringify(equipment, null, 2)
    );
}