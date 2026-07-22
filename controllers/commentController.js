import {
    readComments,
    saveComments
} from "../utils/comments.js";


// Create comment or reply
export function createComment(req, res) {

    const comments = readComments();

    const { postId, text, parentId } = req.body;

    // Validate input
    if (!postId || !text?.trim()) {
        return res.status(400).send(
            "Post ID and comment text are required."
        );
    }

    // Check parent comment
    if (
        parentId &&
        !comments.some(
            comment => comment.id == parentId
        )
    ) {
        return res.status(404).send(
            "Parent comment not found."
        );
    }

    const newComment = {
        id: Date.now(),
        postId,
        userId: req.user.id,
        username: req.user.username,
        text: text.trim(),
        parentId: parentId ?? null,
        createdAt: new Date().toISOString()
    };

    comments.push(newComment);

    saveComments(comments);

    return res.status(201).json(newComment);

}



// Get comments for one post
export function getComments(req, res) {

    const comments = readComments();

    const postComments = comments.filter(
        comment =>
            comment.postId == req.params.postId
    );

    return res.status(200).json(postComments);

}