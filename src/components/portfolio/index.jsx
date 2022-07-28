import React, {
  useContext,
  Fragment,
  useState,
  lazy,
  Suspense,
  useRef,
} from "react";
import { appContext } from "/src/context";
import { Spinner } from "../helpers";
import { Animation } from "../helpers";
import "./style.scss";

export function Portfolio() {
  const {
    goToTop,
    language: { portfolio, header },
  } = useContext(appContext);
  const { title, sections } = portfolio;

  const [renderSection, setRenderSection] = useState("code");

  const section = useRef();

  const lazySections = {
    code: lazy(() => import("./components/Code")),
    ui: lazy(() => import("./components/Uiux")),
    assets: lazy(() => import("./components/Design")),
  };

  const ToRender = lazySections[renderSection];

  const handleSection = (newSection) => () => {
    goToTop(section);
    setRenderSection(newSection);
  };

  return (
    <div ref={section} id={header.sections[4]} className="portfolio section">
      <Animation>
        <h2>{title}</h2>

        <div className="switch">
          {sections.map(({ name, translate }) => (
            <Fragment key={name}>
              <input
                className="switch__input"
                type="radio"
                id={name}
                name="switchPortfolio"
                value={name}
                defaultChecked={name === sections[0].name}
              />
              <label
                className="switch__label"
                onClick={handleSection(name)}
                htmlFor={name}
              >
                {translate}
              </label>
            </Fragment>
          ))}
        </div>

        <Suspense fallback={<Spinner />}>
          <ToRender />
        </Suspense>
      </Animation>
    </div>
  );
}
