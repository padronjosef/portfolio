import React, { useContext } from 'react';
import { appContext } from '/src/context';
import { Animation } from '../helpers';
import './style.scss';

export function Main() {
  const { language: { main } } = useContext(appContext);
  const { span, name, quote, message } = main;

  return (
    <Animation id='Main' className='main section hero'>
      <div className='hero'>
        <span className='hero__span'>{span}</span>
        <h1 className='hero__title'>{name}</h1>
        <q className='hero__quote' cite={quote}>{quote}</q>
        <p className='hero__messege'>{message}</p>
      </div>
    </Animation>
  );
};
