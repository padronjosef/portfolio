import React, { useState, createContext, useEffect } from 'react';
import { fadeInAnimation } from '../components/helpers';
import { enLang, esLang } from '/src/locales';

export const appContext = createContext();

export function ContextProvider({ children }) {
  const defaultLang = localStorage.getItem('lang');
  const setDefaultLang = lang => localStorage.setItem('lang', lang);

  const [locale, setLocale] = useState(defaultLang || 'es');
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);
  const [showHeader, setshowHeader] = useState(false);

  const setLanguage = language => {
    setLocale(language);
    setDefaultLang(language);
    fadeInAnimation()
  };

  const toogleLanguage = () => setLanguage(locale === 'en' ? 'es' : 'en')

  useEffect(() => !defaultLang && setDefaultLang('en'), []);

  useEffect(() => {
    const updateWindowDimensions = () => { setIsDesktop(window.innerWidth > 768) };

    window.addEventListener("resize", updateWindowDimensions);

    return () => window.removeEventListener("resize", updateWindowDimensions)
  }, []);

  const toogleHeader = () => !isDesktop && setshowHeader(!showHeader)

  const languages = {
    en: enLang,
    es: esLang,
  };

  const state = {
    locale,
    defaultLang,
    setLanguage,
    toogleLanguage,
    language: languages[locale],

    isDesktop,

    showHeader,
    toogleHeader,
  };

  return (
    <appContext.Provider value={state}>
      {children}
    </appContext.Provider>
  )
}