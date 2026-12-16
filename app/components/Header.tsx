"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";

function LangSwitch({ language, setLanguage, className = "" }: { language: string; setLanguage: (l: "en" | "es") => void; className?: string }) {
  const opts = [
    { code: "en" as const, flag: "gb", label: "English" },
    { code: "es" as const, flag: "es", label: "Español" },
  ];
  return (
    <div className={`items-center gap-1 rounded-full border border-white/20 bg-white/10 p-1 backdrop-blur ${className}`} role="group" aria-label="Language / Idioma">
      {opts.map((o) => (
        <button key={o.code} type="button" onClick={() => setLanguage(o.code)} aria-pressed={language === o.code} title={o.label} aria-label={o.label}
          className={`flex h-7 w-7 items-center justify-center rounded-full transition ${language === o.code ? "bg-white ring-2 ring-boticPurple" : "opacity-60 hover:opacity-100"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://flagcdn.com/${o.flag}.svg`} alt="" width={20} height={14} className="h-[14px] w-5 rounded-[2px] object-cover" />
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const path = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleScrollTo = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    setIsMenuOpen(false);

    if (path !== "/") {
      window.location.href = `/#${sectionId}`;
      return;
    }

    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const darkHeroPages = ["/", "/careers", "/blog"];
  const hasDarkHero = darkHeroPages.includes(path) || path.startsWith("/blog/");

  const navItems = [
    { href: "/", label: t("nav.home"), isLink: true },
    {
      href: "/#core-services",
      label: t("nav.services"),
      onClick: (e: React.MouseEvent) => handleScrollTo(e, "core-services"),
    },
    {
      href: "/#process",
      label: t("nav.process"),
      onClick: (e: React.MouseEvent) => handleScrollTo(e, "process"),
    },
    {
      href: "/#industries",
      label: t("nav.industries"),
      onClick: (e: React.MouseEvent) => handleScrollTo(e, "industries"),
    },
    {
      href: "/#about-us",
      label: t("nav.about"),
      onClick: (e: React.MouseEvent) => handleScrollTo(e, "about-us"),
    },
    { href: "/careers", label: t("nav.careers"), isLink: true },
    { href: "/blog", label: t("nav.blog"), isLink: true },
  ];

  const handleContact = () => {
    window.open("https://outlook.office.com/bookwithme/user/5dc7b4ad41ef41dfa5e4f1053f4710b8@boticpartners.com/meetingtype/n6FtRriP-0afMrnBYzgN9w2?anonymous&ep=mlink", "_blank");
  };

  const renderNavItem = (item: any, isMobile = false) => {
    const baseClasses = "text-[15px] font-semibold tracking-wide transition-colors duration-200";

    const desktopColor = hasDarkHero
      ? isScrolled
        ? "text-gray-900 hover:text-boticPurple"
        : "text-white hover:text-gray-200"
      : "text-gray-900 hover:text-boticPurple";

    const mobileColor = "text-gray-900 hover:text-boticPurple";

    const className = isMobile ? `${baseClasses} ${mobileColor}` : `${baseClasses} ${desktopColor}`;

    if (item.isLink) {
      return (
        <Link href={item.href} className={className} onClick={() => setIsMenuOpen(false)}>
          {item.label}
        </Link>
      );
    }

    return (
      <a href={item.href} className={className} onClick={item.onClick as any}>
        {item.label}
      </a>
    );
  };

  return (
    <header className={`py-3.5 px-6 fixed w-full z-50 transition-all duration-300 ${isScrolled || !hasDarkHero ? "bg-white/85 backdrop-blur-xl shadow-sm border-b border-gray-900/5" : "bg-transparent"}`}>
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className={`flex items-center space-x-2 ${path.startsWith("/blog/") ? "hidden md:flex" : ""}`}>
          <Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/botic%20long-Uu1ik81vsOqA55IYRxP8xIzHs4xpzU.png" alt="Botic Partners" width={200} height={50} className="h-8 w-auto drop-shadow" />
        </Link>
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <React.Fragment key={item.href}>{renderNavItem(item)}</React.Fragment>
          ))}
        </nav>
        <div className={`flex items-center space-x-4 ${path.startsWith("/blog/") ? "w-full justify-end md:w-auto md:justify-start" : ""}`}>
          <LangSwitch language={language} setLanguage={setLanguage} className="hidden md:flex" />
          <Button
            // variant={`${isScrolled && path !== "/" ? "default" : "secondary"}`}
            variant="default"
            size="sm"
            className="hidden md:inline-flex text-white rounded-full px-5 shadow-lg shadow-boticPurple/25"
            onClick={handleContact}
          >
            {t("nav.contact")}
          </Button>
          <button className="md:hidden" onClick={toggleMenu}>
            <Menu className={`h-6 w-6 ${isScrolled || !hasDarkHero ? "text-gray-700" : "text-white"}`} />
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden mt-4 bg-white rounded-lg shadow-lg p-4">
          <nav className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <React.Fragment key={item.href}>{renderNavItem(item, true)}</React.Fragment>
            ))}
          </nav>
          <div className="mt-4 flex justify-between items-center">
            <LangSwitch language={language} setLanguage={setLanguage} className="flex border-gray-200 bg-gray-100" />
            <Button variant="default" size="sm" onClick={handleContact}>
              {t("nav.contact")}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
