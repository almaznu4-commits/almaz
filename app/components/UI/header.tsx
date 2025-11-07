"use client";

import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
  Link,
  Button
} from "@heroui/react";
import { useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  return (
    <header className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 shadow-xl fixed top-0 z-50">
      <div className="max-w-7xl mx-auto px-8">
        <Navbar
          onMenuOpenChange={setIsMenuOpen}
          isBordered={false}
          className="bg-transparent text-white py-4" // <-- Увеличили высоту
          maxWidth="full"
        >
          {/* Логотип */}
          <NavbarBrand className="flex items-center justify-center">
            <p className="font-extrabold text-3xl bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-400">
              Almaz<span className="text-white">Project</span>
            </p>
          </NavbarBrand>

          {/* Центрированное меню */}
          <NavbarContent className="hidden sm:flex gap-10 mx-auto" justify="center">
            <NavbarItem>
              <Link href="/" className="text-white text-lg hover:text-yellow-300 transition">
                Главная
              </Link>
            </NavbarItem>
            <NavbarItem>
              <Link href="#about" className="text-white text-lg hover:text-yellow-300 transition">
                О нас
              </Link>
            </NavbarItem>
            <NavbarItem>
              <Link href="#contacts" className="text-white text-lg hover:text-yellow-300 transition">
                Контакты
              </Link>
            </NavbarItem>
          </NavbarContent>

          {/* Правая часть */}
          <NavbarContent justify="end" className="gap-4">
            <NavbarItem>
              <button
                onClick={toggleTheme}
                className="p-3 rounded-full bg-white/20 hover:bg-white/30 transition"
                title={darkMode ? "Светлая тема" : "Тёмная тема"}
              >
                {darkMode ? <Sun size={22} /> : <Moon size={22} />}
              </button>
            </NavbarItem>

            <NavbarItem className="hidden sm:flex">
              <Button as={Link} href="#login" color="secondary" variant="flat" size="lg">
                Войти
              </Button>
            </NavbarItem>
            <NavbarItem className="hidden sm:flex">
              <Button as={Link} href="#signup" color="primary" variant="shadow" size="lg">
                Регистрация
              </Button>
            </NavbarItem>

            <NavbarMenuToggle
              aria-label={isMenuOpen ? "Закрыть меню" : "Открыть меню"}
              className="sm:hidden"
            />
          </NavbarContent>

          {/* Мобильное меню */}
          <NavbarMenu className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white text-center">
            <NavbarMenuItem>
              <Link href="/" className="block py-2 hover:text-yellow-300">
                Главная
              </Link>
            </NavbarMenuItem>
            <NavbarMenuItem>
              <Link href="#about" className="block py-2 hover:text-yellow-300">
                О нас
              </Link>
            </NavbarMenuItem>
            <NavbarMenuItem>
              <Link href="#contacts" className="block py-2 hover:text-yellow-300">
                Контакты
              </Link>
            </NavbarMenuItem>
            <NavbarMenuItem>
              <Button as={Link} href="#login" color="secondary" variant="flat" className="w-full mt-3">
                Войти
              </Button>
            </NavbarMenuItem>
            <NavbarMenuItem>
              <Button as={Link} href="#signup" color="primary" variant="shadow" className="w-full">
                Регистрация
              </Button>
            </NavbarMenuItem>
          </NavbarMenu>
        </Navbar>
      </div>
    </header>
  );
}
