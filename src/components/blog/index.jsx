import React, { useState, useContext, useEffect } from 'react';
import { appContext } from '/src/context';
import { BtnShow } from '../helpers';
import { Article } from './components/Article';
import { Animation } from '../helpers';

import './style.scss';

export function Blog() {
  const { isDesktop, language: { header, blog: { title, articles } } } = useContext(appContext);

  const articlesToRender = isDesktop ? articles?.slice(0, 3) : articles?.slice(0, -1)

  const [totalToRender, setTotalToRender] = useState(articlesToRender);

  const total = totalToRender?.length;
  const minimum = articlesToRender?.length;

  useEffect(() => { setTotalToRender(articlesToRender) }, [isDesktop])

  const hadlerClick = () => setTotalToRender(total === minimum ? articles : articlesToRender)

  return (
    <div id={header.sections[5]} className='blog section'>
      <Animation>
        <h2>{title}</h2>
        <Article totalToRender={totalToRender} />
        {isDesktop && (
          <BtnShow
            minimun={3}
            total={total}
            value={articles.length}
            onClick={hadlerClick}
          />
        )}
      </Animation>
    </div>
  );
};
