import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../../db";
import ENV from "../utils/config";
import { BlogSchema, LoginSchema, registerSchema } from "../utils/type";
import { useActionState } from "react";

export const createBlog = async (req: Request, res: Response) => {
    const userId = req.userId;
    const { success, data, error } = BlogSchema.safeParse(req.body);
    if (!success) {
        return res.status(400).json({ message: error.message });
    }
    const { title, content } = data;

    const existingUser = await prisma.user.findUnique({ where: { id: userId } });
    if (!existingUser) {
        return res.status(409).json({ message: "User does not exists" });
    }
    const blog = await prisma.blogs.create({
        data: { title, content, userId: userId, author: "nobody" },
    });

    return res.status(201).json({
        message: "blog created successful",
        blogId: blog.id
    });
};

export const getBlogs = async (req: Request, res: Response) => {
    const blogs = await prisma.blogs.findMany();
    res.status(201).json({
        blogs
    });
};

export const getBlog = async (req: Request, res: Response) => {
    const blog = await prisma.blogs.findUnique({
        where: { id: req.body.id }
    });
    res.status(201).json({
        blog
    });
};