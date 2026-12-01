"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [language, setLanguage] = useState<"fr" | "ar">("fr");

  useEffect(() => {
    const savedLanguage = localStorage.getItem("kachfa-language");

    if (savedLanguage === "ar" || savedLanguage === "fr") {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    localStorage.setItem("kachfa-language", language);
  }, [language]);

  const isArabic = language === "ar";

  return (
    <>
      <header className="site-header">
        <Link className="brand" href="/">
          KACHFA<span className="brand-dot">.</span>
        </Link>

        <nav
          className="main-nav"
          aria-label={isArabic ? "التنقل الرئيسي" : "Navigation principale"}
        >
          <Link href="/destinations">
            {isArabic ? "الوجهات" : "Destinations"}
          </Link>
          <Link href="/activites">
            {isArabic ? "الأنشطة" : "Activités"}
          </Link>
          <Link href="/hebergements">
            {isArabic ? "الإقامة" : "Hébergements"}
          </Link>
          <Link href="/carte">
            {isArabic ? "الخريطة" : "Carte"}
          </Link>
          <Link href="/culture">
            {isArabic ? "الثقافة" : "Culture"}
          </Link>
          <Link href="/a-propos">
            {isArabic ? "من نحن" : "À propos"}
          </Link>
        </nav>

        <div className="header-language" role="group" aria-label="Language">
          <button
            type="button"
            className={`language-button ${!isArabic ? "is-active" : ""}`}
            aria-pressed={!isArabic}
            onClick={() => setLanguage("fr")}
          >
            FR
          </button>
          <span className="language-divider">/</span>
          <button
            type="button"
            className={`language-button ${isArabic ? "is-active" : ""}`}
            aria-pressed={isArabic}
            onClick={() => setLanguage("ar")}
          >
            AR
          </button>
        </div>
      </header>

      <main className="inner-page">{children}</main>

      <footer className="site-footer">
        <Link className="brand footer-brand" href="/">
          KACHFA<span className="brand-dot">.</span>
        </Link>
        <p>
          {isArabic ? "اكتشفوا ما هو غير متوقّع." : "Découvrez l’inattendu."}
        </p>
        <span>
          {isArabic
            ? "© 2026 KACHFA — جميع الحقوق محفوظة."
            : "© 2026 KACHFA — Tous droits réservés."}
        </span>
      </footer>
    </>
  );
}