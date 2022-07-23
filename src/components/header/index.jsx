import React, { useContext } from 'react';
import { appContext } from '/src/context';
import { Menu, LangBtn } from './components';
import './style.scss';

export function Header() {
  const { language: { header }, showHeader, toogleHeader, rectTheme, toogleTheme } = useContext(appContext);
  const { logo, resume, moon, sun } = header;

  const icon = rectTheme === 'dark' ? moon : sun;

  const headerToogleStyle = showHeader ? "header--toogle" : ""

  return (
    <header id='header' className={`header ${headerToogleStyle}`} onClick={toogleHeader} >
      <nav className='navbar'>
        <a href='#top' className='logo'>
          <img className='logo__img' src={logo.img} alt={logo.alt} />
        </a>

        <Menu />
        <div className='header__complements'>
          <div className='header__icons'>
            <LangBtn />
            <img className='header__theme' onClick={toogleTheme} src={icon.src} alt={icon.name} />
          </div>
          <a className='header__resume' href={resume.url}>{resume.text}</a>
        </div>
      </nav>
    </header>
  );
};
