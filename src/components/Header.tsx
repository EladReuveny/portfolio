import { Menu, Moon, Palette, Settings, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, type LinkProps } from "@tanstack/react-router";
import { useThemeStore } from "../store/theme.store";
import Logo from "./Logo";

const navLinks: {
  path: LinkProps["to"];
  label: string;
}[] = [
  {
    path: "/about",
    label: "About",
  },
  {
    path: "/projects",
    label: "Projects",
  },
  {
    path: "/services",
    label: "Services",
  },
  {
    path: "/contact",
    label: "Contact",
  },
];

type HeaderProps = {};

const Header = ({}: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [customColor, setCustomColor] = useState<string>(() => {
    return localStorage.getItem("customColor") || "hsl(261, 100%, 61%)";
  });

  const { theme, toggleTheme } = useThemeStore();

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  const preferencesDialog = useRef<HTMLDialogElement | null>(null);

  const openPreferences = () => {
    preferencesDialog.current?.showModal();
  };

  const closePreferences = () => {
    preferencesDialog.current?.close();
  };

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const toggleCustomColor = (e: React.ChangeEvent<HTMLInputElement>) => {
    const color = e.target.value;
    setCustomColor(color);
  };

  useEffect(() => {
    document.documentElement.style.setProperty("--primary-color", customColor);
    localStorage.setItem("customColor", customColor);
  }, [customColor]);

  return (
    <header className="fixed top-0 left-0 w-screen z-100 p-4 bg-(--bg-color)/35 backdrop-blur-sm">
      <nav className="flex items-center justify-between">
        <Logo />

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-10 text-xl text-(--text-color)/60">
          {navLinks.map((link, i) => (
            <li key={`desktop-nav-link-${i}`}>
              <Link
                to={link.path}
                onClick={handleLinkClick}
                className="hover:text-(--text-color)"
                activeProps={{
                  className:
                    "text-(--primary-color) font-bold underline decoration-(--primary-color) decoration-2 underline-offset-6",
                }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3 text-xl">
          {theme === "dark" ? (
            <button type="button" title="Light Mode" onClick={() => toggleTheme("light")}>
              <Sun className="cursor-pointer hover:-translate-y-0.5 hover:text-yellow-200" />
            </button>
          ) : (
            <button type="button" title="Dark Mode" onClick={() => toggleTheme("dark")}>
              <Moon className="cursor-pointer hover:-translate-y-0.5 hover:text-teal-400" />
            </button>
          )}
          <button type="button" title="Preferences" onClick={openPreferences}>
            <Settings className="cursor-pointer hover:brightness-90 hover:-translate-y-0.5" />
          </button>
        </div>

        <button
          type="button"
          className="md:hidden text-2xl hover:brightness-90"
          onClick={toggleMenu}
          title={`${isMenuOpen ? "Close" : "Open"} Menu`}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Navigation */}
        <ul
          className={`md:hidden fixed top-[60px] left-0 z-1 flex flex-col items-center gap-5 w-screen
             text-2xl text-(--text-color)/60 bg-(--bg-color) overflow-y-auto py-4
            ${isMenuOpen ? "h-[calc(100vh-60px)] opacity-100" : "h-0 opacity-0"}`}
        >
          {navLinks.map((link, i) => (
            <li key={`mobile-nav-link-${i}`}>
              <Link
                to={link.path}
                onClick={handleLinkClick}
                className="hover:text-(--text-color)"
                activeProps={{
                  className:
                    "text-(--primary-color) font-bold underline decoration-(--primary-color) decoration-2 underline-offset-6",
                }}
              >
                {link.label}
              </Link>
            </li>
          ))}

          <div className="flex items-center gap-4 mt-2">
            {theme === "dark" ? (
              <button type="button" title="Light Mode" onClick={() => toggleTheme("light")}>
                <Sun className="cursor-pointer hover:-translate-y-0.5 hover:text-yellow-200" />
              </button>
            ) : (
              <button type="button" title="Dark Mode" onClick={() => toggleTheme("dark")}>
                <Moon className="cursor-pointer hover:-translate-y-0.5 hover:text-teal-400" />
              </button>
            )}
            <button type="button" title="Preferences" onClick={openPreferences}>
              <Settings className="cursor-pointer hover:brightness-90 hover:-translate-y-0.5" />
            </button>
          </div>
        </ul>
      </nav>

      <dialog
        ref={preferencesDialog}
        className="fixed top-1/2 left-1/2 -translate-1/2 bg-(--text-color) text-(--bg-color) backdrop:backdrop-blur-sm p-5 border-3 border-(--primary-color) rounded-lg shadow-2xl"
      >
        <button
          type="button"
          title="Close"
          onClick={closePreferences}
          className="absolute top-0 right-0 bg-(--bg-color) text-(--text-color) rounded-full w-6 h-6 hover:brightness-90"
        >
          <X className="w-4 h-4" />
        </button>

        <h2 className="text-3xl font-bold flex items-center justify-center gap-2 mb-3">
          <Palette className="w-6 h-6" /> Preferences
        </h2>
        <div className="flex items-center gap-2 text-lg">
          <p>Choose a custom color: </p>
          <input
            type="color"
            name="color"
            id="color"
            defaultValue={customColor}
            onChange={(e) => toggleCustomColor(e)}
            className="w-32 h-8 hover:scale-105"
          />
        </div>
      </dialog>
    </header>
  );
};

export default Header;
