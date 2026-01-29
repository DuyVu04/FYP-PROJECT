"use client";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import handleAPI from "@/apis/handleAPI";
import { addAuth } from "@/store/reducers/auth-reducers";
import { decodeJWT } from "@/utils/jwtUtils";
import { toast } from "sonner";

export interface LoginCredentials {
    username: string;
    password: string;
}

export function useAuth() {
    const dispatch = useDispatch();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const login = async (credentials: LoginCredentials) => {
        setIsLoading(true);
        setError(null);

        try {
            const res = await handleAPI("/auth/token", credentials, "post");

            if (!res.result.token) {
                throw new Error("No token received");
            }

            // Decode JWT token
            const payload = decodeJWT(res.result.token);

            if (!payload) {
                throw new Error("Invalid token");
            }

            // Dispatch to Redux
            dispatch(
                addAuth({
                    id: payload.jti,
                    email: payload.sub,
                    name: payload.sub,
                })
            );

            toast.success("Login successful!"); // Show notification

            // Redirect based on role
            const redirectPath = res.role === "ADMIN"
                ? "/admin/dashboard"
                : "/user/dashboard";

            // Delay redirect slightly to show toast
            setTimeout(() => {
                router.push(redirectPath);
            }, 1000);

            return { success: true };
        } catch (err: any) {
            const errorMessage = err?.message || "Invalid username or password";
            setError(errorMessage);
            toast.error(errorMessage); // Show notification
            return { success: false, error: errorMessage };
        } finally {
            setIsLoading(false);
        }
    };

    return {
        login,
        isLoading,
        error,
    };

}
