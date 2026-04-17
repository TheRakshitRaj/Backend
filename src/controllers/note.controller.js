import mongoose from "mongoose";
import Note from "../models/note.model.js";

export const createNote = async (req, res) => {
    try {
        const { title, content, category, isPinned } = req.body;

        // validation
        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: "Title and content are required",
                data: null,
            });
        }

        const note = await Note.create({
            title,
            content,
            category,
            isPinned,
        });

        return res.status(201).json({
            success: true,
            message: "Note created successfully",
            data: note,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null,
        });
    }
};

export const bulkCreateNotes = async (req, res) => {
    try {
        const { notes } = req.body;

        if (!notes || !Array.isArray(notes) || notes.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Notes array is required and cannot be empty",
                data: null,
            });
        }

        const createdNotes = await Note.insertMany(notes);

        return res.status(201).json({
            success: true,
            message: `${createdNotes.length} notes created successfully`,
            data: createdNotes,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null,
        });
    }
};

export const getAllNotes = async (req, res) => {
    try {
        const notes = await Note.find();

        return res.status(200).json({
            success: true,
            message: "Notes fetched successfully",
            data: notes,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null,
        });
    }
};

export const getNoteById = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID",
                data: null,
            });
        }

        const note = await Note.findById(id);

        if (!note) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
                data: null,
            });
        }

        return res.status(200).json({
            success: true,
            message: "Note fetched successfully",
            data: note,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null,
        });
    }
};

export const replaceNote = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID",
                data: null,
            });
        }

        const updatedNote = await Note.findByIdAndUpdate(id, req.body, {
            new: true,
            overwrite: true,
            runValidators: true,
        });

        if (!updatedNote) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
                data: null,
            });
        }

        return res.status(200).json({
            success: true,
            message: "Note replaced successfully",
            data: updatedNote,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null,
        });
    }
};

export const updateNote = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID",
                data: null,
            });
        }

        if (Object.keys(req.body).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Request body cannot be empty",
                data: null,
            });
        }

        const updatedNote = await Note.findByIdAndUpdate(id, req.body, {
            new: true,
            runValidators: true,
        });

        if (!updatedNote) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
                data: null,
            });
        }

        return res.status(200).json({
            success: true,
            message: "Note updated successfully",
            data: updatedNote,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null,
        });
    }
};

export const deleteNote = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid note ID",
                data: null,
            });
        }

        const deletedNote = await Note.findByIdAndDelete(id);

        if (!deletedNote) {
            return res.status(404).json({
                success: false,
                message: "Note not found",
                data: null,
            });
        }

        return res.status(200).json({
            success: true,
            message: "Note deleted successfully",
            data: null,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null,
        });
    }
};

export const bulkDeleteNotes = async (req, res) => {
    try {
        const { ids } = req.body;

        if (!ids || !Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({
                success: false,
                message: "IDs array is required and cannot be empty",
                data: null,
            });
        }

        const result = await Note.deleteMany({ _id: { $in: ids } });

        return res.status(200).json({
            success: true,
            message: `${result.deletedCount} notes deleted successfully`,
            data: result.deletedCount,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message,
            data: null,
        });
    }
};