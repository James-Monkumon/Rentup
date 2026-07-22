import fs from "fs";

const FILE_NAME = "data/users.json";

export function readUsers() {
    if (!fs.existsSync(FILE_NAME)) {
        return [];
    }

    const data = fs.readFileSync(FILE_NAME, "utf8");

    return data ? JSON.parse(data) : [];
}

export function saveUsers(users) {
    fs.writeFileSync(
        FILE_NAME,
        JSON.stringify(users, null, 2)
    );
}