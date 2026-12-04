import { Moon, Sun } from "lucide-react";
import { useRef } from "react";
import { flushSync } from "react-dom";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const FADE_MS = 800;
const HOLD_MS = 600;
const OVERLAY_COLOR = { light: "hsl(210 30% 97%)", dark: "hsl(222 47% 4%)" };

export default function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const busy = useRef(false);
  const isDark = resolvedTheme !== "light";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  // Fade a full-screen cover in, swap the theme behind it, pause, then fade it out.
  // This works in every modern browser.
  async function toggleTheme() {
    if (busy.current) return;
    busy.current = true;
    const next = isDark ? "light" : "dark";
    const cover = document.createElement("div");
    cover.setAttribute("aria-hidden", "true");
    cover.dataset.themeFade = next;
    cover.style.cssText = `position:fixed;inset:0;z-index:9999;opacity:0;background:${OVERLAY_COLOR[next]}`;
    document.body.appendChild(cover);
    const fade = (from: number, to: number) =>
      cover.animate([{ opacity: from }, { opacity: to }], { duration: FADE_MS, easing: "ease-in-out", fill: "forwards" }).finished;
    try {
      await fade(0, 1);
      flushSync(() => setTheme(next));
      await new Promise(resolve => setTimeout(resolve, HOLD_MS));
      await fade(1, 0);
    } catch {
      setTheme(next);
    } finally {
      cover.remove();
      busy.current = false;
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={() => void toggleTheme()}
      aria-label={label}
      title={label}
      className={cn("shrink-0 gap-2 border-primary/30 bg-primary/5 text-primary hover:bg-primary/15", className)}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      <span className="hidden sm:inline">{isDark ? "Light mode" : "Dark mode"}</span>
    </Button>
  );
}
