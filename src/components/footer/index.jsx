import React, { useContext } from 'react';
import { appContext } from '/src/context';
import { Animation } from '../helpers';
import { Description, SocialNetworks, CopyWrite } from './components';
import './style.scss';

export function Footer() {
  const { language: { header } } = useContext(appContext);

  return (
    <div className='background-div' id={header.sections[7]} >
      <Animation className='footer'>
        <Description />
        <SocialNetworks />
        <CopyWrite />
      </Animation>
    </div>
  );
}