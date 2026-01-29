import React from "react";
import Image from "next/image";
import { LoginForm } from "@/features/auth/components/loginForm";
import Link from "next/link";

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 transition-colors duration-300">
      {/* Brand Header */}
      <div className="flex flex-col items-center mb-8">
        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center shadow-md mb-2">
          <Image
            src="/Images/logo.png"
            alt="Logo"
            width={30}
            height={30}
            className="rounded-md"
          />
        </div>
        <h1 className="text-2xl font-serif font-bold text-foreground">
          Fast Elearning
        </h1>
      </div>

      {/* Main Login Card */}
      <div className="w-full max-w-[450px] bg-card text-card-foreground rounded-[2rem] shadow-xl p-8 md:p-12 border border-border">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-serif font-bold mb-2">Welcome Back</h2>
          <p className="text-muted-foreground text-sm font-medium">
            Continue your academic progress.
          </p>
        </div>
        

        {/* Form Đăng nhập */}
        <LoginForm />
        {/* Divider */}
        <div className="relative flex items-center justify-center mt-8 mb-8">
          <div className="border-t border-border w-full"></div>
          <span className="bg-card px-4 text-[10px] text-muted-foreground uppercase tracking-widest absolute">
            Or continue social platform
          </span>
        </div>

        {/* Social Logins */}
        <div className="space-y-3 mb-8">
          <button className="w-full flex items-center justify-center gap-3 border border-input p-3 rounded-full hover:bg-muted transition-all text-sm font-semibold">
            <img src="/google-icon.svg" className="w-5 h-5" alt="Google" />
            Log in with Google
          </button>
          <button className="w-full flex items-center justify-center gap-3 border border-input p-3 rounded-full hover:bg-muted transition-all text-sm font-semibold">
            <img src="/linkedin-icon.svg" className="w-5 h-5" alt="LinkedIn" />
            Log in with LinkedIn
          </button>
        </div>

        <p className="text-center mt-10 text-sm text-muted-foreground">
          &apos;Don&apos;t have an account?&apos;{" "}
          <Link
            href="/register"
            className="text-primary font-bold hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>

      {/* Footer link */}
      <Link
        href="/"
        className="mt-8 flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors"
      >
        <span>←</span> Back to homepage
      </Link>
    </div>
  );
};

export default LoginPage;
