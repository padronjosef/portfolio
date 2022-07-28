import React, { useState, useContext, useEffect, useRef } from "react";
import { appContext } from "/src/context";
import { BtnShow } from "../helpers";
import { Article } from "./components/Article";
import { Animation } from "../helpers";

import "./style.scss";

export function Blog() {
  const {
    isDesktop,
    goToTop,
    language: {
      header,
      blog: { title, articles },
    },
  } = useContext(appContext);

  const section = useRef();

  const articlesToRender = isDesktop
    ? articles?.slice(0, 3)
    : articles?.slice(0, -1);

  const [totalToRender, setTotalToRender] = useState(articlesToRender);

  const total = totalToRender?.length;
  const minimum = articlesToRender?.length;

  useEffect(() => {
    setTotalToRender(articlesToRender);
  }, [isDesktop]);

  const handlerClick = () => {
    goToTop(section);

    setTotalToRender(total === minimum ? articles : articlesToRender);
  };

  return (
    <div ref={section} id={header.sections[5]} className="blog section">
      <Animation>
        <h2>{title}</h2>
        <Article totalToRender={totalToRender} />
        {isDesktop && (
          <BtnShow
            minimum={3}
            total={total}
            value={articles.length}
            onClick={handlerClick}
          />
        )}
      </Animation>
    </div>
  );
}
