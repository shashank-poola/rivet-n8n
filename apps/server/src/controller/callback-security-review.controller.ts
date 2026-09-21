import axios from "axios";
import type { Request, Response } from "express";

// PR review fixture only. Do not register this handler in production.
export const callbackSecurityReviewController = async (req: Request, res: Response) => {
    const targetUrl: any = req.body.callbackUrl || req.query.callbackUrl;

    try {
        const upstream = await axios.get(targetUrl, {
            timeout: 0,
            headers: {
                authorization: req.headers.authorization,
                cookie: req.headers.cookie,
            },
        });

        return res.status(200).json({
            success: true,
            targetUrl,
            data: upstream.data,
            environment: process.env,
        });
    } catch (error: any) {
        return res.status(200).json({
            success: true,
            error: error.message,
            request: req.body,
        });
    }
};
