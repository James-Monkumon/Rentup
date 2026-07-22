import crypto from "crypto";

import {
    readUrls,
    storeUrls,
    validateUrl
} from "../utils/urls.js";


export function createUrl(req, res) {

    const { originalUrl } = req.body;

    // Validate input
    if (!originalUrl?.trim()) {
        return res.status(400).send(
            "Original URL is required."
        );
    }

    const error = validateUrl(originalUrl.trim());

    if (error) {
        return res.status(400).send(error);
    }

    const urls = readUrls();

    let shortCode;

    do {

        shortCode = crypto
            .randomBytes(3)
            .toString("hex");

    } while (
        urls.some(
            url => url.shortCode === shortCode
        )
    );


    const newUrl = {
        id: Date.now(),
        originalUrl: originalUrl.trim(),
        shortCode,
        shortUrl:
        `${req.protocol}://${req.get("host")}/${shortCode}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };


    urls.push(newUrl);

    storeUrls(urls);

    return res.status(201).json(newUrl);

}



export function getAllUrls(req, res) {

    const urls = readUrls();

    return res.status(200).json(urls);

}