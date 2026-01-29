"use client";
import React from "react";
import Form from "next/form";
import Link from "next/link";
import { FormInput } from "@/features/auth/components/inputFormRegister";

interface RegisterFormProps {
  onSubmit: (formData: FormData) => void;
  isLoading: boolean;
}

export function RegisterForm({ onSubmit, isLoading }: RegisterFormProps) {
  return (
    <div className="w-full max-w-md space-y-8">
      {/* Header */}
      <div className="text-center md:text-left">
        <h2 className="text-3xl font-bold text-foreground">Create Account</h2>
        <p className="text-muted-foreground mt-2">
          Join our academic community today.
        </p>
      </div>

      {/* Form */}
      <Form action={onSubmit} className="space-y-4">
        {/* First Name & Last Name */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormInput
            label="First Name"
            name="firstName"
            placeholder="John"
            required
            disabled={isLoading}
          />
          <FormInput
            label="Last Name"
            name="lastName"
            placeholder="Doe"
            required
            disabled={isLoading}
          />
        </div>

        {/* Username */}
        <FormInput
          label="User Name"
          name="username"
          placeholder="johndoe123"
          required
          disabled={isLoading}
        />

        {/* Date of Birth */}
        <FormInput
          label="Date of Birth"
          name="dob"
          type="date"
          required
          disabled={isLoading}
        />

        {/* Password */}
        <FormInput
          label="Password"
          name="password"
          type="password"
          placeholder="••••••••"
          required
          disabled={isLoading}
        />

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-lg shadow-lg hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-4"
        >
          {isLoading ? "Processing..." : "Create Account"}
        </button>
      </Form>

      {/* Login Link */}
      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-primary font-bold hover:underline transition-all"
        >
          Sign In
        </Link>
      </p>
    </div>
  );
}