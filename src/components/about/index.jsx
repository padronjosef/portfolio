import React, { useContext, useState } from 'react';
import { appContext } from '/src/context';
import { Animation } from '../helpers';
import { Experience, Companies } from './components';
import './style.scss';

export function About() {
  const { language: { about, header } } = useContext(appContext);
  const { summary, jobs } = about
  const { title, name, description, footer, subTitle, storyLink, readHere } = summary;

  const [experience, setExperience] = useState(jobs[0]);

  return (
    <Animation id={header.sections[2]} className='about section'>
      <h2>{title}</h2>
      <div className='about__resume'>
        <p>{name}</p>
        <p>
          {description}
          <a target='_blank' rel='noreferrer' href={storyLink}>
            {" " + readHere}
          </a>
        </p>
        <p>{footer}</p>
      </div>
      <h3>{subTitle}</h3>

      <div className='experience-wrapper'>
        <Experience setExperience={setExperience} />
        <Companies experience={experience} />
      </div>
    </Animation>
  );
};
