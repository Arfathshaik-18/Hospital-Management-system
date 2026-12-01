import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

import { UserRole } from "../entities/doctor.js";

export interface AuthUser {
    id: number;
    role?: string;
    type?: string
}

declare global {
    namespace Express {
        interface Request {
            user?: AuthUser
        }
    }
}

export const verifyToken = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {

        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                message: "Authorization header missing"
            })
        }

        const token = authHeader?.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "Token is missing"
            })
        }

        const decoded = jwt.verify(
            token,
            "my_secreat_key_2026"
        ) as AuthUser

        req.user = decoded

        next()

    } catch (err: any) {
        res.status(401).json({
            message: "Invalid or expired Token"
        })
    }
}

export const authorizeRoles = (...allowedRoles: UserRole[]) => {
    return (req: Request, res: Response, next: NextFunction) => {

        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }

        if (!req.user.role) {
            return res.status(403).json({
                message: "User role is missing"
            })
        }

        if (!allowedRoles.includes(req.user.role as UserRole)) {
            return res.status(403).json({
                message: "You are not allowed to access this resource"
            })
        }

        next()
    }
}

export const authorizeTypes = (...allowedTypes: ("STAFF" | "PATIENT")[]) => {
    return (req: Request, res: Response, next: NextFunction) => {

        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            })
        }

        if (!req.user.type) {
            return res.status(403).json({
                message: "User type is missing"
            })
        }

        if (!allowedTypes.includes(req.user.type as "STAFF" | "PATIENT")) {
            return res.status(403).json({
                message: "You are not allowed to access this resource"
            })
        }

        next()
    }
}

export const authorizePermission = (config: {
    roles?: UserRole[],
    types?: ("STAFF" | "PATIENT")[]
}) => {
    return (req: Request, res: Response, next: NextFunction) => {

        if (!req.user) {
            res.status(401).json({
                message: "Unauthorized"
            })
        }

        const roles = config.roles ?? ([] as UserRole[]);
        const types = config.types ?? ([] as ("STAFF" | "PATIENT")[]);

        const hasValidRole = req.user?.role && roles.includes(req.user.role as UserRole);

        const hasValidType = req.user?.type && types.includes(req.user.type as "STAFF" | "PATIENT");

        if (hasValidRole || hasValidType) {
            return next();
        }

        return res.status(403).json({
            message: "You are not allowed to access this resource"
        });
    }
}
