import React from 'react'
import { Tooltip } from '../../helpers'

export function Certificates({ certificate }) {
  return (
    <div className='courses'>
      {certificate.map(({ link, img, name, id }) => (
        <Tooltip key={id} text={name}>
          <a className='certificate' target='__blank' href={link}>
            <img className='certificate__img' src={img} alt={name} />
          </a>
        </Tooltip>
      ))}
    </div>
  )
}
