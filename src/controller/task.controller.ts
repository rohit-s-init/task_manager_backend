import type { Request, Response } from "express";
import type { RowDataPacket } from "mysql2";
import pool from "../config/db.js";


interface Task extends RowDataPacket {
    id: number,
    title: string,
    completed: boolean,
    created_at: Date
}


function validataTitle(title: string): { success: boolean, message: string } {
    if (!title || typeof title !== "string" || title.trim() === "") {
        return { success: false, message: "invalid title" };
    }
    if (title.length > 255) {
        return {
            success: false,
            message: "Title must be less than 255 characters"
        };
    }
    return { success: true, message: "valid title" };
}


export const getTasks = async (req: Request, res: Response) => {
    try {
        const [rows] = await pool.query<Task[]>("SELECT * FROM tasks");

        return res.json({
            success: true,
            data: rows
        });
    } catch (error) {
        console.log("some server occured");
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const createTask = async (req: Request, res: Response) => {
    const { title }: { title: string } = req.body;
    const titleValidation = validataTitle(title)
    if (!titleValidation.success) {
        return res.status(400).json({
            success: false,
            message: titleValidation.message
        });
    }

    try {
        const [result]: any = await pool.query(
            "INSERT INTO tasks (title) VALUES (?)",
            [title.trim()]
        );

        const newTask = {
            id: result.insertId,
            title: title.trim(),
            completed: false,
            createdAt: new Date().toISOString()
        };

        return res.status(200).json({
            success: true,
            data: newTask
        });

    } catch (error) {
        console.log("some server error occured");
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const updateTask = async (req: Request, res: Response) => {
    const id: number = Number(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "task ID not present"
        });
    }

    try {
        const [rows] = await pool.query<Task[]>(
            "SELECT * FROM tasks WHERE id = ?",
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        const task = rows[0]!;

        if (task.completed) {
            return res.status(400).json({
                success: false,
                message: "Task already completed"
            });
        }

        await pool.query(
            "UPDATE tasks SET completed = TRUE WHERE id = ?",
            [id]
        );

        return res.json({
            success: true,
            data: { id, completed: true }
        });

    } catch (error) {
        console.log("some server error occured");
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const deleteTask = async (req: Request, res: Response) => {
    const id: number = Number(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "task ID not present"
        });
    }

    try {
        const [rows] = await pool.query<Task[]>(
            "SELECT * FROM tasks WHERE id = ?",
            [id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        await pool.query("DELETE FROM tasks WHERE id = ?", [id]);

        return res.json({
            success: true,
            data: { id }
        });

    } catch (error) {
        console.log("some server occured");
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

