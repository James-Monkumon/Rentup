import fs from "fs";

const FILE_NAME = "data/comments.json";

// Read comments
export function readComments() {
    if (!fs.existsSync(FILE_NAME)) {
        return [];
    }

    const data = fs.readFileSync(FILE_NAME, "utf8");

    return data ? JSON.parse(data) : [];
}

// Save comments
export function saveComments(comments) {
    fs.writeFileSync(
        FILE_NAME,
        JSON.stringify(comments, null, 2)
    );
}