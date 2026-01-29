// hooks/useRegister.ts
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import handleAPI from "@/apis/handleAPI";
import { registerSchema } from "@/schemas/register-schema";

export function useRegister() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const register = async (formData: FormData) => {
    setIsLoading(true);

    try {
      // Convert FormData to Object
      const rawData = Object.fromEntries(formData.entries());

      // Validate
      const validation = registerSchema.safeParse(rawData);
      
      if (!validation.success) {
        toast.error(validation.error.issues[0].message);
        return { success: false };
      }

      // Call API
      const res = await handleAPI("/users", validation.data, "post");

      // Handle response
      if (res.code === 1000) {
        toast.success("Registration successful!");

        // Save credentials for auto-fill
        if (typeof window !== "undefined") {
          const { username, password } = validation.data;
          sessionStorage.setItem(
            "auto_fill_login",
            JSON.stringify({ username, password })
          );
        }

        // Redirect to login after 1.5s
        setTimeout(() => {
          router.push("/login");
        }, 1500);

        return { success: true };
      } else if (res.code === 1002) {
        toast.error("User already exists!");
        return { success: false, error: "User already exists" };
      } else {
        toast.error(`Registration failed: ${res.message || "Unknown error"}`);
        return { success: false, error: res.message };
      }
    } catch (error) {
      console.error("Register Error:", error);
      toast.error("Something went wrong. Please try again.");
      return { success: false, error: "Network error" };
    } finally {
      setIsLoading(false);
    }
  };

  return {
    register,
    isLoading,
  };
}