export function uploadImage(req, res) {

    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "No file uploaded.",
        });
    }

    res.status(200).json({
        success: true,
        message: "File uploaded successfully.",
        filename: req.file.filename,
        originalName: req.file.originalname,
        size: req.file.size,
        mimeType: req.file.mimetype,
        imageUrl:
        `http://localhost:3000/uploads/images/${req.file.filename}`
    });

}



export function uploadDocument(req, res) {

    if (!req.file) {
        return res.status(400).json({
            success: false,
            message: "No document uploaded."
        });
    }

    res.status(200).json({
        success: true,
        message: "Document uploaded successfully.",
        filename: req.file.filename,
        originalName: req.file.originalname,
        size: req.file.size,
        mimeType: req.file.mimetype,
        documentUrl:
        `http://localhost:3000/uploads/documents/${req.file.filename}`
    });

}