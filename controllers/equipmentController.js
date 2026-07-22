import {
    readEquipment,
    saveEquipment
} from "../utils/equipment.js";

// Create equipment
export function createEquipment(req, res) {

    const {
        name,
        category,
        description,
        pricePerDay,
        location
    } = req.body;

    // Validate input
    if (
        !name?.trim() ||
        !category?.trim() ||
        !description?.trim() ||
        !location?.trim() ||
        !pricePerDay
    ) {
        return res.status(400).send(
            "Name, category, description, price per day and location are required."
        );
    }

    const equipment = readEquipment();

    const newEquipment = {
        id: Date.now(),
        ownerId: req.user.id,
        ownerUsername: req.user.username,
        name: name.trim(),
        category: category.trim(),
        description: description.trim(),
        pricePerDay: Number(pricePerDay),
        location: location.trim(),
        availability: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    equipment.push(newEquipment);

    saveEquipment(equipment);

    return res.status(201).json(newEquipment);

}

// Get all equipment
export function getAllEquipment(req, res) {

    const equipment = readEquipment();

    return res.status(200).json(equipment);

}

// Get logged in user's equipment
export function getMyEquipment(req, res) {

    const equipment = readEquipment();

    const myEquipment = equipment.filter(
        item =>
            item.ownerId === req.user.id
    );

    return res.status(200).json(myEquipment);

}

// Get equipment by ID
export function getEquipmentById(req, res) {

    const equipment = readEquipment();

    const item = equipment.find(
        item =>
            item.id == req.params.id
    );

    if (!item) {
        return res.status(404).send(
            "Equipment not found."
        );
    }

    return res.status(200).json(item);

}

// Update equipment
export function updateEquipment(req, res) {

    const equipment = readEquipment();

    const item = equipment.find(
        item =>
            item.id == req.params.id
    );

    if (!item) {
        return res.status(404).send(
            "Equipment not found."
        );
    }

    if (item.ownerId !== req.user.id) {
        return res.status(403).send(
            "You are not allowed to update this equipment."
        );
    }

    const {
        name,
        category,
        description,
        pricePerDay,
        location,
        availability
    } = req.body;

    if (name?.trim()) {
        item.name = name.trim();
    }

    if (category?.trim()) {
        item.category = category.trim();
    }

    if (description?.trim()) {
        item.description = description.trim();
    }

    if (location?.trim()) {
        item.location = location.trim();
    }

    if (pricePerDay) {
        item.pricePerDay = Number(pricePerDay);
    }

    if (typeof availability === "boolean") {
        item.availability = availability;
    }

    item.updatedAt = new Date().toISOString();

    saveEquipment(equipment);

    return res.status(200).json(item);

}

// Delete equipment
export function deleteEquipment(req, res) {

    const equipment = readEquipment();

    const item = equipment.find(
        item =>
            item.id == req.params.id
    );

    if (!item) {
        return res.status(404).send(
            "Equipment not found."
        );
    }

    if (item.ownerId !== req.user.id) {
        return res.status(403).send(
            "You are not allowed to delete this equipment."
        );
    }

    const updatedEquipment = equipment.filter(
        item =>
            item.id != req.params.id
    );

    saveEquipment(updatedEquipment);

    return res.status(200).json({
        message: "Equipment deleted successfully."
    });

}