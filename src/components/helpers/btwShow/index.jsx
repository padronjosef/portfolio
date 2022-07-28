import React, { useContext } from 'react';
import { appContext } from '/src/context';
import './style.scss';

export function BtnShow({ minimum, total, value, onClick }) {
  const { language: { ViewMore } } = useContext(appContext);

  return (
    <button type='button' onClick={onClick} className='btn'>
      {total === minimum ? `${ViewMore} ${value}` : 'Show Less'}
    </button>
  )
}