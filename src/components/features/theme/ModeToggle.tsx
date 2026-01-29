'use client'
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"

export function ModeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])
  if (!mounted) return <div className="w-8 h-8" />

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative p-2 rounded-md hover:bg-muted transition-colors text-foreground"
      aria-label="Chuyển chế độ sáng/tối"
    >
      <Moon className="h-5 w-5 absolute inset-0 transition-all duration-300 rotate-0 scale-100 dark:rotate-90 dark:scale-0" />
      <Sun className="h-5 w-5 absolute inset-0 transition-all duration-300 -rotate-90 scale-0 dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Chuyển theme</span>
    </button>
  )
}




