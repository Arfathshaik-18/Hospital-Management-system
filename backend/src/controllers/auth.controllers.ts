import { Request, Response } from "express";
import { login, changePassword } from "../services/auth.service.js";

export const loginUser = async (
    req: Request,
    res: Response
) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            res.status(400).json({
                message: "Email and Password are required"
            })
        }

        const result = await login(email, password);

        res.status(200).json({
            message: "Login Successfull",
            ...result
        })

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}

export const changeUserPassword = async (
    req: Request,
    res: Response
) => {
    try {

        if (!req.user) {
            res.status(401).json({
                message : "Unauthorized"
            })
        }

        const { oldPassword, newPassword } = req.body;

        if (!oldPassword || !newPassword) {
            res.status(400).json({
                message: "old password and new password are required"
            })
        }

        const result = await changePassword(
            req.user.id, 
            oldPassword, 
            newPassword
        );

        res.status(200).json(result);

    } catch (err: any) {
        res.status(500).json({
            message: err.message
        })
    }
}