"use client";
import React from "react";
import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import { ModeToggle } from "./features/theme/ModeToggle";
import Image from "next/image";
import { useTranslations } from "next-intl";

const HeaderComponent = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [isVisible, setIsVisible] = React.useState(true);
  const headerRef = React.useRef<HTMLDivElement>(null);
  const t = useTranslations("nav");

  // Theo dõi scroll để ẩn/hiện header
  React.useEffect(() => {
    let previousScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const headerHeight = headerRef.current?.offsetHeight || 0;

      if (currentScrollY <= 10) {
        // Gần đầu trang → luôn hiện
        setIsVisible(true);
      } else if (currentScrollY > previousScrollY && currentScrollY > headerHeight) {
        // Scroll down → ẩn
        setIsVisible(false);
      } else if (currentScrollY < previousScrollY) {
        // Scroll up → hiện
        setIsVisible(true);
      }

      previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Khóa cuộn trang khi mở menu mobile
  React.useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 left-0 w-full z-50 border-b border-border bg-background transition-transform duration-300 ease-in-out ${isVisible ? "translate-y-0" : "-translate-y-full"
          }`}
      >
        <div className="flex items-center justify-between py-4 px-4 sm:px-8 w-full ml-10">
          {/* 1. Desktop Navigation (Left) */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground flex-1">
            <div className="">
              <Link href="/">
                <Image
                  src="/Images/logo.png"
                  alt="Company Logo"
                  width={40}
                  height={20}
                  className="rounded-lg"
                />
              </Link>
            </div>
            <Link href="/" className="sr-hover:text-foreground transition-colors font-bold text-xl">
              Fast English
            </Link>
            <Link
              href="/community"
              className="hover:text-foreground transition-colors"
            >
              {t("community")}
            </Link>
            <Link
              href="/help"
              className="font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("help")}
            </Link>
            <Link
              href="/about"
              className="font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("about")}
            </Link>
            <LanguageSwitcher />
          </nav>

          {/* 2. Mobile Menu Toggle */}
          <div className="md:hidden flex-1">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-foreground p-2"
            >
              {isMenuOpen ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* 4. Desktop Navigation (Right) */}
          <nav className="hidden md:flex items-center justify-end gap-6 text-sm flex-1 mr-10">
            <ModeToggle />
            <Link
              href="/login"
              className="font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("signIn")}
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 text-sm font-semibold border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-primary-foreground transition-all"
            >
              {t("signUp")}
            </Link>
          </nav>

          {/* 5. Mobile Navigation Icons (Right side of header) */}
          <div className="md:hidden flex-1 flex justify-end gap-2 items-center">
            <LanguageSwitcher />
            <Link
              href="/signup"
              className="px-3 py-1.5 text-xs font-semibold border-2 border-primary text-primary rounded-md"
            >
              {t("signUp")}
            </Link>
          </div>
        </div>
      </header>

      {/* 6. Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-background transition-transform duration-300 ease-in-out z-40 ${isMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex justify-between items-center p-4 border-b border-border">
          <div className="w-8 h-8 bg-primary border-2 border-foreground rounded-full"></div>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <button
              onClick={() => setIsMenuOpen(false)}
              className="text-foreground p-2"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        <nav className="flex flex-col items-center justify-center h-full -mt-16 gap-8 text-xl font-medium text-muted-foreground">
          <Link
            href="/community"
            onClick={() => setIsMenuOpen(false)}
            className="hover:text-foreground"
          >
            {t("community")}
          </Link>
          <Link
            href="/help"
            onClick={() => setIsMenuOpen(false)}
            className="hover:text-foreground"
          >
            {t("help")}
          </Link>
          <Link
            href="/signin"
            onClick={() => setIsMenuOpen(false)}
            className="hover:text-foreground"
          >
            {t("signIn")}
          </Link>
        </nav>
      </div>
    </>
  );
};

export default HeaderComponent;