import { Moon, Sun } from "lucide-react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme !== "light";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  function toggleTheme() {
    const next = isDark ? "light" : "dark";
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Cross-fade the whole page where the browser supports view transitions.
    if (!document.startViewTransition || reduceMotion) {
      setTheme(next);
      return;
    }
    document.startViewTransition(() => {
      // The class must change inside this callback so the browser captures the new colors.
      document.documentElement.classList.remove("light", "dark");
      document.documentElement.classList.add(next);
      flushSync(() => setTheme(next));
    });
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn("shrink-0 gap-2 border-primary/30 bg-primary/5 text-primary hover:bg-primary/15", className)}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      <span className="hidden sm:inline">{isDark ? "Light mode" : "Dark mode"}</span>
    </Button>
  );
}
