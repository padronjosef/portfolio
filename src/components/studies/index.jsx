import React, { useContext, useState, useMemo, useEffect, useRef } from "react";
import { appContext } from "/src/context";
import { Animation, BtnShow, NotFound } from "../helpers";
import { Certificates } from "./components/Certificates";
import { debounce } from "lodash";
import "./style.scss";

export function Studies() {
  const {
    isDesktop,
    goToTop,
    language: { studies, header },
  } = useContext(appContext);
  const { certificates, title, placeholder } = studies;

  const initialToShow = isDesktop ? 14 : 9;
  const initialState = studies.certificates.slice(0, initialToShow);

  const [certificate, setCertificate] = useState(initialState);
  const [input, setInput] = useState("");
  const trimmedInput = input?.trim();

  const section = useRef();

  useEffect(() => {
    setCertificate(initialState);
  }, [isDesktop]);

  const total = certificate.length;
  const minimum = initialState.length;
  const allTheCertificates = certificates.length;

  const handleClick = () => {
    goToTop(section);

    total === minimum
      ? setCertificate(certificates)
      : setCertificate(initialState);
  };

  const filteredCertificated = studies.certificates.filter(({ name }) => {
    const normalizedName = name.trim()?.toLocaleLowerCase();
    return normalizedName.includes(trimmedInput.toLocaleLowerCase());
  });

  const certificateToShow = trimmedInput.length
    ? filteredCertificated
    : certificate;

  const eventHandler = (event) => setInput(event.target.value);
  const useCallBackDebounced = useMemo(() => debounce(eventHandler, 300), []);

  return (
    <div ref={section} id={header.sections[6]} className="section studies">
      <Animation>
        <h2 className="studies__title">{title}</h2>
        <input
          className="studies__search"
          type="search"
          placeholder={placeholder}
          onChange={useCallBackDebounced}
        />
        <Certificates certificate={certificateToShow} />
        {!trimmedInput.length && (
          <BtnShow
            minimum={minimum}
            total={total}
            value={`${allTheCertificates}`}
            onClick={handleClick}
          />
        )}
        {!certificateToShow.length && <NotFound />}
      </Animation>
    </div>
  );
}
