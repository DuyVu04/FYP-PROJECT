"use client";
import Form from "next/form";
import { useAuth } from "../hooks/useAuth";
import { useEffect, useRef } from "react";

export function LoginForm() {
  const { login, isLoading, error } = useAuth();
  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  // Auto-fill SAU KHI component đã render
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const stored = sessionStorage.getItem("auto_fill_login");
    if (!stored) return;

    try {
      const { username, password } = JSON.parse(stored);
      
      // Trực tiếp set value vào DOM, KHÔNG gọi setState
      if (usernameRef.current) {
        usernameRef.current.value = username || "";
      }
      if (passwordRef.current) {
        passwordRef.current.value = password || "";
      }
    } catch (error) {
      console.error("Failed to parse stored credentials:", error);
    }
  }, []);

  const handleSubmit = async (formData: FormData) => {
    const username = formData.get("username") as string;
    const password = formData.get("password") as string;
    await login({ username, password });
  };

  return (
    <div className="w-full max-w-md space-y-8">
      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {/* Form */}
      <Form action={handleSubmit} className="space-y-5">
        {/* Username Field */}
        <div>
          <label
            htmlFor="username"
            className="block text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1"
          >
            User Name
          </label>
          <input
            ref={usernameRef}
            id="username"
            name="username"
            type="text"
            required
            disabled={isLoading}
            placeholder="admin"
            className="w-full bg-card border border-border p-3 rounded-lg text-foreground focus:ring-2 focus:ring-primary outline-none transition-all disabled:opacity-50"
          />
        </div>

        {/* Password Field */}
        <div>
          <label
            htmlFor="password"
            className="block text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1"
          >
            Password
          </label>
          <input
            ref={passwordRef}
            id="password"
            name="password"
            type="password"
            required
            disabled={isLoading}
            placeholder="••••••••"
            className="w-full bg-card border border-border p-3 rounded-lg text-foreground focus:ring-2 focus:ring-primary outline-none transition-all disabled:opacity-50"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-lg shadow-lg hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Signing In..." : "Sign In"}
        </button>
      </Form>
    </div>
  );
}