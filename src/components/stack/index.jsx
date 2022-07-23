import React, { useContext, useState } from 'react';
import { appContext } from '/src/context';
import { Animation } from '../helpers';
import { StackLeft, StackRight } from './components';
import './style.scss';

export function Stack() {
  const { language: { stack, header } } = useContext(appContext);
  const { title, icons } = stack;
  const [tech, setTech] = useState(icons[0]);

  return (
    <Animation id={header.sections[3]} className='stack section'>
      <h2>{title}</h2>
      <div className='stack__wrapper'>
        <StackLeft setTech={setTech} />
        <StackRight tech={tech} />
      </div>
    </Animation>
  );
};
