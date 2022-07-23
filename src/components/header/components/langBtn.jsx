import React, { useState, useContext } from 'react';
import { appContext } from '/src/context';

export function LangBtn() {
  const { locale, defaultLang, language: { header }, toogleLanguage } = useContext(appContext);
  const { english, spanish } = header;

  const [iconToRender, setIconToRender] = useState(locale === "en" ? english : spanish)

  const { text, url } = iconToRender

  const handleChange = () => {
    toogleLanguage()
    setIconToRender(locale === "en" ? spanish : english)
  }

  return (
    <div className='langBtn'>
      <span className='langBtn__filter' onClick={handleChange} />
      <img className='langBtn__icon' src={url} alt={text} />
    </div>
  );
};
