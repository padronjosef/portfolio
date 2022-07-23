import React, { Fragment, useContext } from 'react';
import { appContext } from '/src/context';

export function Experience({ setExperience }) {
  const { language: { about: { jobs } } } = useContext(appContext);

  const handleClick = item => () => setExperience(item)

  return (
    <div className='experience'>
      {jobs.map((item) => {
        const { name } = item
        const defaultChecked = name === jobs[0].name
        return (
          <Fragment key={name}>
            <input
              className='experience__input'
              type='radio'
              id={name}
              name='switchExperience'
              value={name}
              defaultChecked={defaultChecked}
            />
            <label className='experience__label' onClick={handleClick(item)} htmlFor={name} >
              {name}
            </label>
          </Fragment>
        )
      })}
    </div>
  );
};
