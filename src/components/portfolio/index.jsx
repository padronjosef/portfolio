import React, { useContext, Fragment, useState, lazy, Suspense } from 'react';
import { appContext } from '/src/context';
import { Animation, Spinner } from '../helpers';
import './style.scss';

export function Portfolio() {
  const { language: { portfolio, header } } = useContext(appContext);
  const { title, sections } = portfolio;

  const [renderSecction, setRenderSecction] = useState('Code');

  const lazySections = {
    'Code': lazy(() => import('./components/Code')),
    'UI/UX': lazy(() => import('./components/Uiux')),
    'Designs': lazy(() => import('./components/Design'))
  }

  const ToRender = lazySections[renderSecction]

  const handleSection = section => () => setRenderSecction(section)

  return (
    <Animation id={header.sections[4]} className='portfolio section'>
      <h2>{title}</h2>

      <div className='switch'>
        {sections.map((section) => (
          <Fragment key={section}>
            <input
              className='switch__input'
              type='radio'
              id={section}
              name='switchPortfolio'
              value={section}
              defaultChecked={section === sections[0]}
            />
            <label
              className='switch__label'
              onClick={handleSection(section)}
              htmlFor={section}
            >
              {section}
            </label>
          </Fragment>
        ))}
      </div>

      <Suspense fallback={<Spinner />} >
        <ToRender />
      </Suspense>
    </Animation>
  );
};
