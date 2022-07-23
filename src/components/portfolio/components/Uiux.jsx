import React, { useContext } from 'react';
import { appContext } from '/src/context';
import { Animation } from '../../helpers';

function Uiux() {
  const { language: { portfolio } } = useContext(appContext);
  const { uxix } = portfolio;

  return (
    <Animation className='projects'>
      {uxix.slice(0, 5)?.map(({ link, img, name }) => (
        <a className='projects__figure' href={link} target='__black' key={name}>
          <img className='projects__img' src={img} alt={name} />
        </a>
      ))}
    </Animation>
  );
};

export default Uiux;
