import React, { useContext } from 'react';
import { appContext } from '/src/context';

export function Description() {
  const { language: { footer, email } } = useContext(appContext);
  const { span, title, message, cta } = footer;

  return (
    <>
      <span className='footer__span'>{span}</span>
      <h2 className='footer__title'>{title}</h2>
      <p className='footer__messege'>{message}</p>
      <a className='footer__btn btn' href={`mailto:${email}`}>{cta}</a>
    </>
  );
};
