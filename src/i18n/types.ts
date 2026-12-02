export interface Link {
  url: string;
  text: string;
}

export interface Icon {
  src: string;
  alt: string;
}

export interface Job {
  name: string;
  time: string;
  positions: { title: string; description: string }[];
}

export interface Tech {
  name: string;
  img: string;
  p: string;
  link: string;
}

export interface Project {
  name: string;
  github: string;
  demo: string;
  description: string;
  stack: string;
  img: string;
}

export interface Gallery {
  name: string;
  img: string;
  png: string;
  link: string;
}

export interface Article {
  img: string;
  link: string;
  time: string;
  title: string;
  paragraph: string;
}

export interface Certificate {
  id: string;
  name: string;
  img: string;
  link: string;
  status?: string;
}

export interface Social {
  name: string;
  img: string;
  link: string;
}

/** Shape of one language's content. Every language must provide every key. */
export interface Dictionary {
  email: string;
  ViewMore: string;
  header: {
    /** Section ids; index 0 is a placeholder and index 1 is the hero. */
    sections: string[];
    logo: { img: string; alt: string };
    moon: Icon;
    sun: Icon;
    resume: Link;
    english: Link;
    spanish: Link;
    changeLanguage: string;
  };
  main: { span: string; name: string; quote: string; message: string };
  about: {
    summary: {
      title: string;
      name: string;
      description: string;
      footer: string;
      subTitle: string;
      storyLink: string;
      readHere: string;
    };
    jobs: Job[];
  };
  stack: { title: string; icons: Tech[] };
  portfolio: {
    title: string;
    sections: { name: string; translate: string }[];
    behance: string;
    projects: Project[];
    designs: Gallery[];
    uxix: Gallery[];
  };
  blog: { title: string; articles: Article[] };
  studies: { title: string; placeholder: string; certificates: Certificate[] };
  footer: {
    span: string;
    title: string;
    message: string;
    cta: string;
    madeBy: string;
    social: Social[];
  };
}
