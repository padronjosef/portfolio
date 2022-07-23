import React, { useContext } from 'react';
import { appContext } from '/src/context';

export function SocialNetworks() {
  const { language: { footer: { social } } } = useContext(appContext);

  return (
    <ul className='social'>
      {social.map(({ link, img, name }) => (
        <li className='social__item' key={name}>
          <a className='social__link' rel='noreferrer' href={link} target='_blank'>
            <img className='social__img' src={img} alt={name} />
            {name}
          </a>
        </li>
      ))}
    </ul>
  );
};
