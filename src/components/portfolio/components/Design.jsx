import React, { useContext } from 'react';
import { appContext } from '/src/context';
import { Animation } from '../../helpers';

function Design() {
  const { language: { portfolio, ViewMore } } = useContext(appContext);
  const { designs, behance } = portfolio;

  return (
    <Animation className='center'>
      <div className='projects'>
        {designs.slice(0, 9)?.map(({ img, name }) => (
          <figure className='projects__figure' key={name}>
            <img className='projects__img' src={img} alt={name} />
          </figure>
        ))}
      </div>
      <a className='btn' target="_blank" href={behance}>
        {ViewMore}
      </a>
    </Animation>
  );
};

export default Design;
