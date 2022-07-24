import React, { useContext, useState } from 'react';
import { appContext } from '/src/context';
import { Experience, Companies } from './components';
import { Animation } from '../helpers';
import './style.scss';

export function About() {
  const { language: { header, about: { summary, jobs } } } = useContext(appContext);
  const { title, name, description, footer, subTitle, storyLink, readHere } = summary;

  const [experience, setExperience] = useState(jobs[0]);

  return (
    <div id={header.sections[2]} className='about section'>
      <Animation>
        <h2>{title}</h2>
        <div className='about__resume'>
          <p>{name}</p>
          <p>{description}
            <a target='_blank' rel='noreferrer' href={storyLink}> {readHere}</a>
          </p>
          <p>{footer}</p>
        </div>
        <h3>{subTitle}</h3>

        <div className='experience-wrapper'>
          <Experience setExperience={setExperience} />
          <Companies experience={experience} />
        </div>
      </Animation>
    </div>
  );
};
