import React, { useContext, Fragment, useState, lazy, Suspense } from 'react';
import { appContext } from '/src/context';
import { Spinner } from '../helpers';
import { Animation } from '../helpers';
import './style.scss';

export function Portfolio() {
  const { language: { portfolio, header } } = useContext(appContext);
  const { title, sections } = portfolio;

  const [renderSecction, setRenderSecction] = useState('code');

  const lazySections = {
    'code': lazy(() => import('./components/Code')),
    'ui': lazy(() => import('./components/Uiux')),
    'assets': lazy(() => import('./components/Design'))
  }

  const ToRender = lazySections[renderSecction]

  const handleSection = newSection => () => setRenderSecction(newSection)

  return (
    <div id={header.sections[4]} className='portfolio section'>
      <Animation>
        <h2>{title}</h2>

        <div className='switch'>
          {sections.map(({ name, translate }) => (
            <Fragment key={name}>
              <input
                className='switch__input'
                type='radio'
                id={name}
                name='switchPortfolio'
                value={name}
                defaultChecked={name === sections[0].name}
              />
              <label className='switch__label' onClick={handleSection(name)} htmlFor={name} >
                {translate}
              </label>
            </Fragment>
          ))}
        </div>

        <Suspense fallback={<Spinner />} >
          <ToRender />
        </Suspense>
      </Animation>
    </div>
  );
};
