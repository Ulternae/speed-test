"use client"
import { ZIcon } from "@zcorvus/z-icons/react";
import { Button } from "@/components/ui/button";
import { Link, usePathname } from '@/i18n/navigation';
import { useLocale } from "@/hooks/useLocale";
import dynamic from "next/dynamic";
import { useState } from "react";

const AppearanceSwitcher = ({ theme }: { theme: string }) => {
  const pathname = usePathname()
  const [currentTheme, setCurrentTheme] = useState(theme);

  const setThemeDynamic = async () => {
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    setCurrentTheme(newTheme);
    
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(newTheme);
    
    await fetch("/api/preferences", {
      method: "POST",
      body: JSON.stringify({ theme: newTheme }),
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
  const { nextLocale } = useLocale();

  return (
    <div className="flex gap-2 items-center absolute bottom-4 right-4">
      <Button variant="secondary" onClick={setThemeDynamic} aria-label="Toggle theme" className="px-0 py-0 w-9">
        <ThemeComponent theme={currentTheme} />
      </Button>
      <Link href={pathname} locale={nextLocale}>
        <Button variant="secondary">
          <ZIcon name="language" type={"mina"} className="w-6 h-6 transition-all duration-300" />
        </Button>
      </Link>

    </div>
  );
}

const ThemeComponent = dynamic<{ theme: string }>(() => Promise.resolve(ThemeButton), { ssr: false });

const ThemeButton = ({ theme }: { theme: string }) => {

  return (
    <ZIcon name={theme === "dark" ? "moon" : "sun"} type={"mina"} className="w-6 h-6 transition-all duration-300" />
  )

}

export { AppearanceSwitcher }
