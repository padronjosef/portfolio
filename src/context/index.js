import React, { useState, createContext, useEffect } from "react";
import { enLang, esLang } from "/src/locales";

export const appContext = createContext();

export function ContextProvider({ children }) {
  const defaultLang = localStorage.getItem("lang");
  const defaultTheme = localStorage.getItem("color-theme") || "dark";
  const setDefaultLang = (lang) => localStorage.setItem("lang", lang);

  const [locale, setLocale] = useState(defaultLang || "en");
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);
  const [showHeader, setShowHeader] = useState(false);

  const [rectTheme, setReactTheme] = useState(defaultTheme);

  useEffect(() => {
    const updateWindowDimensions = () => {
      setIsDesktop(window.innerWidth > 768);
    };

    window.addEventListener("resize", updateWindowDimensions);

    return () => window.removeEventListener("resize", updateWindowDimensions);
  }, []);

  useEffect(() => {
    // setting initial local storage values
    !defaultLang && setDefaultLang("en");

    const preferredTheme =
      window.matchMedia("(prefers-color-scheme: less-dark-theme)").matches &&
      "less-dark-theme";

    // Set the theme between the chosen one, preferred browser one or "dark" by default
    windowTheme(defaultTheme || preferredTheme);
  }, []);

  function fadeInAnimation() {
    const theme = document.getElementById("theme");

    theme.classList.remove("theme--animation");
    setTimeout(() => theme.classList.add("theme--animation"), 300);
  }

  const setLanguage = (language) => {
    setLocale(language);
    setDefaultLang(language);
    fadeInAnimation();
  };

  const toogleLanguage = () => setLanguage(locale === "en" ? "es" : "en");

  const languages = {
    en: enLang,
    es: esLang,
  };

  function windowTheme(newTheme) {
    localStorage.setItem("color-theme", newTheme);
    document.documentElement.setAttribute("data-color-theme", newTheme);
  }

  function toogleTheme() {
    const newTheme = defaultTheme === "dark" ? "less-dark-theme" : "dark";

    setReactTheme(newTheme);
    windowTheme(newTheme);
    fadeInAnimation();
  }

  const goToTop = (element) => {
    const windowScroll = window.scrollY;
    const elementTop = element.current?.offsetTop;

    if (windowScroll !== elementTop) {
      window.scrollTo(0, elementTop);
    }
  };

  const toogleHeader = () => !isDesktop && setShowHeader(!showHeader);

  const state = {
    locale,
    defaultLang,
    setLanguage,
    toogleLanguage,
    language: languages[locale],

    isDesktop,

    showHeader,
    goToTop,
    toogleHeader,

    rectTheme,
    toogleTheme,
  };

  return <appContext.Provider value={state}>{children}</appContext.Provider>;
}
