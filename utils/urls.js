import fs from "fs";

const FILE_NAME = "data/urls.json";

export function readUrls() {
    if (!fs.existsSync(FILE_NAME)) {
        return [];
    }

    const data = fs.readFileSync(FILE_NAME, "utf8");

    return data ? JSON.parse(data) : [];
}

export function storeUrls(urls) {
    fs.writeFileSync(
        FILE_NAME,
        JSON.stringify(urls, null, 2)
    );
}

// Validate URL
export function validateUrl(originalUrl) {

    if (!originalUrl) {
        return "Original URL is required.";
    }

    if (typeof originalUrl !== "string") {
        return "Original URL must be a string.";
    }

    try {

        const parsedUrl = new URL(originalUrl);

        if (
            parsedUrl.protocol !== "http:" &&
            parsedUrl.protocol !== "https:"
        ) {
            return "Only HTTP and HTTPS URLs are allowed.";
        }

    } catch {

        return "Invalid URL format.";

    }

    return null;

}