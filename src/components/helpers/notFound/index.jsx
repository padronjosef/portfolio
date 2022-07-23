import React, { useContext } from 'react';
import { appContext } from '/src/context';
import './style.scss';

export function NotFound() {
  const { language: { ViewMore } } = useContext(appContext);

  return (
    <div className='notFound'>
      <div className='four'>4
        <div className="shine-3"></div>
        <div className="shine-4"></div>
      </div>
      <div className='four' >4
        <div className="shine-3"></div>
        <div className="shine-4"></div>
      </div>
      <div className="stars-container">
        <div className="stars">
          <div></div>
          <div></div>
          <div></div>
        </div>
        <div className="stars">
          <div></div>
          <div></div>
          <div></div>
        </div>
        <div className="stars">
          <div></div>
          <div></div>
          <div></div>
        </div>
        <div className="stars">
          <div></div>
          <div></div>
          <div></div>
        </div>
        <div className="stars">
          <div></div>
          <div></div>
          <div></div>
        </div>
        <div className="stars-2"></div>
        <div className="stars-2"></div>
        <div className="stars-2"></div>
        <div className="stars-2"></div>
        <div className="stars-2"></div>
        <div className="stars-2"></div>
      </div>

      <div className="moon"></div>

      <div className="planet-container">
        <div className="planet-ring2"></div>
        <div className="planet"></div>
        <div className="shine"></div>
        <div className="shine-2"></div>
        <div className="planet-ring"></div>
        <div className="planet-crater"></div>
      </div>

      <div className="meteor-container">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>

      <div className="meteor-container-2">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>

      <div className="meteor-container-3">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>

      <div className="meteor-container-4">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
    </div>
  )
}