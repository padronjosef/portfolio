import React, { useContext } from 'react';
import { appContext } from '/src/context';

import Scrollspy from 'react-scrollspy';
import DB from '../../../DB';

export function Menu() {
  const { language: { header } } = useContext(appContext);
  const menu = header.sections;

  return (
    <Scrollspy className='menu' id='menu' items={menu} currentClassName='menu__item--active' offset={-100}>
      {menu.map(item => item && (
        <li key={item} className='menu__item'>
          <a href={`#${item}`} className='menu__link capitalize'>
            {item}
          </a>
        </li>
      ))}
    </Scrollspy>
  )
}
