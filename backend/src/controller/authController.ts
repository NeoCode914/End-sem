import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../../db";
import ENV from "../utils/config";
import { LoginSchema, registerSchema } from "../utils/type";
import { useActionState } from "react";

export const register = async (req: Request, res: Response) => {
    const { success, data, error } = registerSchema.safeParse(req.body);
    if (!success) {
        return res.status(400).json({ message: error.message });
    }
    const { email, password, username } = data;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
        return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
        data: { email, password: hashedPassword, username: username },
    });

    return res.status(201).json({
        message: "Signup successful",
        user: { id: user.id, email: user.email, username: user.username, createdAt: user.createdAt },
    });
};

export const login = async (req: Request, res: Response) => {
    const { success, data, error } = LoginSchema.safeParse(req.body);
    if (!success) {
        return res.status(400).json({ message: error.message });
    }
    const { email, password } = data;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (!existingUser) {
        return res.status(409).json({ message: "User does not exists" });
    }

    const hashedPassword = await bcrypt.compare(password, existingUser.password);
    if (hashedPassword === false) {
        res.status(400).json({
            message: "Incorrect password"
        });
    }

    const token = jwt.sign(existingUser.password, `${process.env.JWT_SECRET}`);
    if (!token) {
        res.status(400).json({
            message: "Internal service error"
        })
    }
    res.status(201).json({
        message: "Login Completed",
        token: token
    });
};