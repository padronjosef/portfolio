import React, { useContext } from 'react';
import { appContext } from '/src/context';

export function StackLeft({ setTech }) {
  const { language: { stack } } = useContext(appContext);

  const handleClick = data => () => setTech(data);

  return (
    <div className='stack-left'>
      {stack.icons.map(data => {
        const { name, img } = data;
        return (
          <figure className='stack-left__figure' key={name}>
            <img
              className='stack-left__img'
              onClick={handleClick(data)}
              src={img}
              alt={name}
            />
          </figure>
        )
      })}
    </div>
  )
};
