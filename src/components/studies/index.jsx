import React, { useContext, useState, useMemo, useEffect } from 'react'
import { appContext } from '/src/context';

import { Animation, BtnShow, NotFound } from '../helpers'
import { Certificates } from './components/Certificates'
import { debounce } from 'lodash'
import './style.scss'

export function Studies() {
  const { isDesktop, language: { studies, header } } = useContext(appContext);
  const { certificates, title, placeholder } = studies

  const inititalToShow = isDesktop ? 14 : 9
  const inititalState = studies.certificates.slice(0, inititalToShow)

  const [certificate, setCertificate] = useState(inititalState)
  const [input, setInput] = useState('')
  const trimedInput = input?.trim()

  useEffect(() => { setCertificate(inititalState) }, [isDesktop])

  const total = certificate.length
  const minimum = inititalState.length
  const allTheCertificates = certificates.length

  const handleClick = () => (
    total === minimum ?
      setCertificate(certificates) :
      setCertificate(inititalState)
  )

  const filteredCertificated = studies.certificates.filter(({ name }) => {
    const normalizedName = name.trim()?.toLocaleLowerCase()
    return normalizedName.includes(trimedInput.toLocaleLowerCase())
  })

  const certificateToShow = trimedInput.length ? filteredCertificated : certificate

  const eventHandler = (event) => setInput(event.target.value)
  const useCallBackDebounced = useMemo(() => debounce(eventHandler, 300), []);

  return (
    <Animation id={header.sections[6]} className='section studies'>
      <div>
        <h2>{title}</h2>
        <input type='search' placeholder={placeholder} onChange={useCallBackDebounced} />
      </div>
      <Certificates certificate={certificateToShow} />
      {
        !trimedInput.length &&
        <BtnShow
          minimun={minimum}
          total={total}
          value={`${allTheCertificates}`}
          onClick={handleClick}
        />
      }
      {!certificateToShow.length && <NotFound />}
    </Animation>
  )
}
