import React, { useContext } from 'react';
import { appContext } from '/src/context';

export function CopyWrite() {
  const { language: { footer: { madeBy } } } = useContext(appContext);

  return (
    <div className='copy-write'>
      <p className='copy-write__message'>{madeBy}</p>
    </div>
  );
};
