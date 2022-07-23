import React, { useContext } from 'react';
import { appContext } from '/src/context';
import './style.scss'

export function BurgerBtn() {
  const { showHeader, toogleHeader } = useContext(appContext);

  const active = showHeader ? 'hamburger--is-active' : ''

  return (
    <div className={`hamburger ${active}`} id='hamburger' onClick={toogleHeader}>
      <div className='hamburger__div' />
      <div className='hamburger__div' />
      <div className='hamburger__div' />
    </div>
  );
};
