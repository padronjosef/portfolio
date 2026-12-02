// Site content ported from the original src/locales. Strings are unchanged; asset URLs point to public/assets.
import type { Dictionary } from './types';

export const es = {
  "email": "josepadron.go@gmail.com",
  "ViewMore": "Ver todos",
  "header": {
    "sections": [
      "",
      "Main",
      "Acerca",
      "Stack",
      "Portafolio",
      "Blog",
      "Estudios",
      "Contacto"
    ],
    "logo": {
      "img": "/assets/logo-gaiden.png",
      "alt": "logo Gaiden"
    },
    "moon": {
      "src": "/assets/moon.webp",
      "alt": "icono de luna"
    },
    "sun": {
      "src": "/assets/sun.webp",
      "alt": "icono de sol"
    },
    "resume": {
      "url": "https://github.com/padronjosef/Portfolio-Assets/raw/main/HV%20Jose%20Padron.pdf",
      "text": "Resume"
    },
    "english": {
      "url": "/assets/english.png",
      "text": "Ingles"
    },
    "spanish": {
      "url": "/assets/spanish.png",
      "text": "Español"
    },
    "changeLanguage": "Cambiar idioma"
  },
  "main": {
    "span": "Hola, mi nombre es",
    "name": "Jose Padron",
    "quote": "Fake it until you make it",
    "message": "Frontend & React Native Developer. Disfruto creando aplicaciones web. Mi objetivo es ser líder tecnológico (TL) en desarrollo web."
  },
  "about": {
    "summary": {
      "title": "Un pequeño resumen sobre mi",
      "name": "¡Hola! Soy Jose, Frontend & React Native Developer.",
      "description": "Disfruto construyendo aplicaciones web, mi objetivo es ser líder tecnológico en desarrollo web. Poco después de terminar mi carrera de ingeniería electrónica, comencé mi viaje en la industria de la tecnología con algunos fracasos pero con muchos más logros.",
      "footer": "Pero siempre trabajando duro para mejorar constantemente y escribir un mejor código. Soy un fanático del espacio y los videojuegos, un pianista retirado y un amante del hardware de PC.",
      "subTitle": "Aquí es donde he trabajado",
      "storyLink": "https://platzi.com/blog/mi-camino-a-platzi/",
      "readHere": " Puedes leer mi historia aquí."
    },
    "jobs": [
      {
        "name": "Bewe Software",
        "time": "Jun 2021 - Actualidad",
        "positions": [
          {
            "title": "Frontend Developer",
            "description": "Actualmente trabajando en la aplicación móvil hecha con React Native y en el proyecto del SaaS, corriendo con JavaScript (ECMAScript 6+) y React.js, Backbone.js, Zustand, Node.js y Mongo DB, Styled Components, Less y Tachyons."
          }
        ]
      },
      {
        "name": "Platzi",
        "time": "Sep 2019 - Feb 2021",
        "positions": [
          {
            "title": "Developer Advocate",
            "description": "Liderar de comunidad de desarrolladores, pruebas de experiencia de usuario (UX), diseño de interfaces (UI) y creación de activos gráficos."
          },
          {
            "title": "Community Relations",
            "description": "Coaching, customer experience e impartir capacitaciones al equipo de trabajo."
          }
        ]
      },
      {
        "name": "Sistema C3",
        "time": "Ene 2019 - Oct 2019",
        "positions": [
          {
            "title": "Fullstack Web Developer",
            "description": "Desarrollo de aplicaciones web y SPAs usando JavaScript (ECMAScript 6+), React.js, CSS, haciendo deployments en GitHub, Cloudflare, Netlify y diseñando interfaces web usando Adobe XD."
          }
        ]
      },
      {
        "name": "Gden Technology",
        "time": "Oct 2018 - Dic 2018",
        "positions": [
          {
            "title": "Co-founder & CEO",
            "description": "Mis primeros pasos como diseñador. Creé assets gráficos con adobe XD y Figma."
          }
        ]
      },
      {
        "name": "Sericincol",
        "time": "Sep 2017 - Oct 2018",
        "positions": [
          {
            "title": "Computer Assistant",
            "description": "Mis primeros pasos como desarrollador frontend. Creé landing pages usando javascript vanilla, html y css."
          }
        ]
      }
    ]
  },
  "stack": {
    "title": "Algunas de las tecnologías que he usado",
    "icons": [
      {
        "name": "React",
        "img": "/assets/stack/react.svg",
        "p": "React es una biblioteca de JavaScript de código abierto para crear interfaces de usuario o componentes de interfaz de usuario. Es mantenido por Facebook y una comunidad de desarrolladores individuales y empresas. React se puede utilizar como base en el desarrollo de aplicaciones móviles o de una sola página.",
        "link": "https://reactjs.org/"
      },
      {
        "name": "JavaScript",
        "img": "/assets/stack/js.svg",
        "p": "JavaScript, a menudo abreviado como JS, es un lenguaje de programación que se ajusta a la especificación ECMAScript. JavaScript es de alto nivel, compilado en tiempo real y multi paradigma. Tiene sintaxis de llaves, escritura dinámica, orientación a objetos basada en prototipos y funciones de primera clase.",
        "link": "https://developer.mozilla.org/en-US/docs/Web/JavaScript"
      },
      {
        "name": "HTML",
        "img": "/assets/stack/html.svg",
        "p": "Hypertext Markup Language (HTML): lenguaje de marcado de hipertexto es el lenguaje  estándar para documentos diseñados para mostrarse en un navegador web. Puede ser asistido por tecnologías como CSS (hojas de estilo en cascada) y lenguajes de secuencias de comandos como JavaScript.",
        "link": "https://developer.mozilla.org/en-US/docs/Web/HTML"
      },
      {
        "name": "CSS",
        "img": "/assets/stack/css.svg",
        "p": "Cascading Style Sheets (CSS): hojas de estilo en cascada es un lenguaje utilizado para describir la presentación de un documento escrito en un lenguaje de marcado como HTML. CSS es una tecnología fundamental de la World Wide Web, junto con HTML y JavaScript.",
        "link": "https://developer.mozilla.org/en-US/docs/Web/CSS"
      },
      {
        "name": "Node.JS",
        "img": "/assets/stack/node.svg",
        "p": "Node.js es un entorno de ejecución en JavaScript para el lado del back-end, multiplataforma y de código abierto que ejecuta código JavaScript fuera de un navegador web. Node.js permite a los desarrolladores usar JavaScript para escribir herramientas de línea de comandos y para secuencias de comandos del lado del servidor para producir contenido de páginas web dinámicas antes de que la página se envíe al navegador web del usuario.",
        "link": "https://nodejs.org/"
      },
      {
        "name": "Express.js",
        "img": "/assets/stack/expressjs.svg",
        "p": "Express.js, o simplemente Express, es un marco de aplicación web back-end para Node.js, lanzado como software gratuito y de código abierto bajo la licencia MIT. Está diseñado para crear aplicaciones web y APIs. Se le ha llamado el marco de servidor estándar de facto para Node.js.",
        "link": "https://expressjs.com/"
      },
      {
        "name": "WebPack",
        "img": "/assets/stack/webpack.svg",
        "p": "Webpack es un paquete de módulos JavaScript de código abierto. Está hecho principalmente para JavaScript, pero puede transformar recursos del Frontend como HTML, CSS e incluso imágenes si se incluyen los cargadores correspondientes. webpack toma módulos con dependencias y genera archivos estáticos que representan esos módulos.",
        "link": "https://webpack.js.org/"
      },
      {
        "name": "Redux",
        "img": "/assets/stack/redux.svg",
        "p": "Redux es una biblioteca JavaScript de código abierto para administrar el estado de la aplicación. Se usa más comúnmente con tecnologías como React o Angular para construir interfaces de usuario. Similar a la arquitectura Flux de Facebook, fue creada por Dan Abramov y Andrew Clark.",
        "link": "https://redux.js.org/"
      },
      {
        "name": "GitHub",
        "img": "/assets/stack/github.svg",
        "p": "Git es un sistema de control de versiones distribuido para rastrear cambios en cualquier conjunto de archivos, originalmente diseñado para coordinar el trabajo entre programadores que cooperan en el código fuente durante el desarrollo de software. Sus objetivos incluyen la velocidad, la integridad de los datos y la compatibilidad con flujos de trabajo no lineales y distribuidos.",
        "link": "https://github.com/"
      },
      {
        "name": "Sass",
        "img": "/assets/stack/sass.svg",
        "p": "Sass es un lenguaje de secuencias de comandos de pre procesador que se interpreta o compila en hojas de estilo en cascada. SassScript es el propio lenguaje de programación. Sass consta de dos sintaxis. La sintaxis original, llamada 'la sintaxis sangrada', usa una sintaxis similar a Haml.",
        "link": "https://sass-lang.com/"
      },
      {
        "name": "Bootstrap",
        "img": "/assets/stack/bootstrap.svg",
        "p": "Bootstrap es un marco CSS gratuito y de código abierto dirigido al desarrollo web front-end, response y móvil first. Contiene plantillas de diseño basadas en CSS y JavaScript para tipografía, formularios, botones, navegación y otros componentes de la interfaz.",
        "link": "https://getbootstrap.com/"
      },
      {
        "name": "Jest",
        "img": "/assets/stack/jest.svg",
        "p": "Jest es un marco de prueba de JavaScript mantenido por Facebook, Inc. diseñado y construido por Christoph Nakazawa con un enfoque en la simplicidad y el soporte para grandes aplicaciones web. Funciona con proyectos que utilizan Babel, TypeScript, Node.js, React, Angular, Vue.js y Svelte.",
        "link": "https://jestjs.io/"
      },
      {
        "name": "Firebase",
        "img": "/assets/stack/firebase.svg",
        "p": "Firebase es una plataforma desarrollada por Google para crear aplicaciones móviles y web. Originalmente era una empresa independiente fundada en 2011. En 2014, Google adquirió la plataforma y ahora es su oferta principal para el desarrollo de aplicaciones.",
        "link": "https://firebase.google.com/"
      },
      {
        "name": "Adobe XD",
        "img": "/assets/stack/adobexd.svg",
        "p": "Adobe XD es una herramienta de diseño de experiencia de usuario basada en vectores para aplicaciones web y aplicaciones móviles, desarrollada y publicada por Adobe Inc. Está disponible para macOS y Windows, aunque hay versiones para iOS y Android para ayudar a obtener una vista previa del resultado del trabajo directamente en dispositivos móviles.",
        "link": "https://www.adobe.com/products/xd.html"
      },
      {
        "name": "Next.js",
        "img": "/assets/stack/nextjs.svg",
        "p": "Next.js es un marco web de desarrollo front-end de React de código abierto que habilita funcionalidades como la representación del lado del servidor y la generación de sitios web estáticos para aplicaciones web basadas en React.",
        "link": "https://nextjs.org/"
      }
    ]
  },
  "portfolio": {
    "title": "Algunos de los proyectos que he construido",
    "sections": [
      {
        "name": "code",
        "translate": "Código "
      },
      {
        "name": "ui",
        "translate": "UI"
      },
      {
        "name": "assets",
        "translate": "Diseños"
      }
    ],
    "behance": "https://www.behance.net/gallery/110691601/Platzi-OpenGrafts",
    "projects": [
      {
        "name": "React portfolio",
        "github": "https://github.com/padronjosef/Portfolio-React",
        "demo": "https://padronjose.com",
        "description": "Hecho desde cero con React.js, Sass, Webpack, AOS, Cloudflare y Netlify. Es un proyecto en continuo desarrollo ya que implemento todos los nuevos conocimientos, tecnologías y técnicas adquiridas.",
        "stack": "React, Sass, webpack",
        "img": "/assets/code/portfolio-react.webp"
      },
      {
        "name": "Sneak Creative",
        "github": "https://github.com/padronjosef/Sneak-Creative",
        "demo": "https://padronjosef.github.io/Sneak-Creative/",
        "description": "Prueba técnica donde me desafiaron a desarrollar una interfaz usando un diseño preestablecido y consumiendo la api de Unsplash sin usar ningún tipo de librería o framework.",
        "stack": "Unsplash API, ES6+",
        "img": "/assets/code/sneak-creative.webp"
      },
      {
        "name": "VideBlog Geek",
        "github": "https://github.com/padronjosef/Firebase-geek-blog",
        "demo": "https://github.com/padronjosef/Firebase-geek-blog",
        "description": "SPA usando JavaScript y FireBase para crear un foro tecnológico que tenga todas las características de una aplicación CRUD.",
        "stack": "React, FireBase, stylus",
        "img": "/assets/code/videoblog-geek-firebase.webp"
      },
      {
        "name": "CRUD Management",
        "github": "https://github.com/padronjosef/React-Badges",
        "demo": "https://github.com/padronjosef/React-Badges",
        "description": "Aplicación CRUD donde usé React.js y Json Fake API para simular la página de inicio de un evento de React ficticio.",
        "stack": "React, Fake Api, CRUD",
        "img": "/assets/code/react-badges.webp"
      },
      {
        "name": "Galaxy Space",
        "github": "https://github.com/padronjosef/Digital-Product",
        "demo": "https://padronjosef.github.io/Digital-Product/",
        "description": "Soy un gran fanático de todo lo relacionado al espacio así que creé esta página web para simular que la humanidad ya pudiera visitar Marte comercialmente.",
        "stack": "Javascript, Bootstrap",
        "img": "/assets/code/galaxy-space.webp"
      }
    ],
    "designs": [
      {
        "name": "OG Apache Spark",
        "img": "/assets/designs/og-apache-spark.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "Infographic Data Science",
        "img": "/assets/designs/infografia-data-science.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG My journey to Platzi.",
        "img": "/assets/designs/og-my-journey-to-platzi.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG IBM + Platzi",
        "img": "/assets/designs/og-ibm-platzi-1.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG #100DaysOfEnglish",
        "img": "/assets/designs/og-100daysofenglish.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG Apple terra.webp",
        "img": "/assets/designs/og-apple-terra.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG Future Gaming",
        "img": "/assets/designs/og-gaming-futuro.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG Clean architecture",
        "img": "/assets/designs/og-clean-architecture.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG criptomonedas telegram",
        "img": "/assets/designs/og-criptomonedas-telegram.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "Meetup Clean Ranks",
        "img": "/assets/designs/meetup-clean-ranks.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG Fin De Año",
        "img": "/assets/designs/og-fin-de-ano-1.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "Meetup Kubernetes IBM",
        "img": "/assets/designs/meetup-kubernetes-ibm.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG Usuarios",
        "img": "/assets/designs/og-usuarios.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG técnica correcta",
        "img": "/assets/designs/og-tecnica-correcta.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "Meetup Women At Platzi",
        "img": "/assets/designs/meetup-women-at-platzi-2.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG lenguaje de programación",
        "img": "/assets/designs/og-lenguaje-de-programacion.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "Infographic Video Game",
        "img": "/assets/designs/infografia-videojuegos.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG Productividad",
        "img": "/assets/designs/og-productividad.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG Platzi MathChallenge",
        "img": "/assets/designs/og-platzimathchallenge.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG Gaming news 2",
        "img": "/assets/designs/og-gaming-news-2.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG Gana tu premio",
        "img": "/assets/designs/og-gana-tu-premio.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG Historias",
        "img": "/assets/designs/og-historias.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG IBM Kubernetes",
        "img": "/assets/designs/og-ibm-kubernetes-1.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG Microsoft",
        "img": "/assets/designs/og-microsoft.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG Markdown",
        "img": "/assets/designs/og-markdown.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG Microsoft",
        "img": "/assets/designs/og-microsoft-2.webp",
        "png": "",
        "link": ""
      },
      {
        "name": "OG CPU Lento",
        "img": "/assets/designs/og-cpu-lento.webp",
        "png": "",
        "link": ""
      }
    ],
    "uxix": [
      {
        "name": "Preview PF Andy Cruz",
        "img": "/assets/ui/preview-pf-andy-cruz.webp",
        "png": "",
        "link": "https://www.behance.net/gallery/110692101/Andy-Cruz-Portfolio"
      },
      {
        "name": "Preview MGV Gaming",
        "img": "/assets/ui/preview-mgv-gaming.webp",
        "png": "",
        "link": "https://www.behance.net/gallery/110690593/MGV-Gaming"
      },
      {
        "name": "Preview PF Sebastian Aldana",
        "img": "/assets/ui/preview-pf-sebastian-aldana.webp",
        "png": "",
        "link": "https://www.behance.net/gallery/113887767/Sebastian-Aldana-Portfolio"
      },
      {
        "name": "Preview PF Johnny Ordones",
        "img": "/assets/ui/preview-pf-jhonny-ordones.webp",
        "png": "",
        "link": "https://www.behance.net/gallery/110617523/Jhonny-Ordonez-Portfolio"
      },
      {
        "name": "Preview PF Jose Padron",
        "img": "/assets/ui/preview-pf-jose-padron.webp",
        "png": "",
        "link": "https://www.behance.net/gallery/110617319/My-Portfolio"
      }
    ]
  },
  "blog": {
    "title": "Todos los artículos que he escrito",
    "articles": [
      {
        "img": "/assets/blog/rubik.webp",
        "link": "https://platzi.com/blog/7-pasos-para-resolver-y-memorizar-el-algoritmo-del-cubo-de-rubbik/",
        "time": "2020",
        "title": "Cubo Rubik",
        "paragraph": "¿Sabías que a Erno Rubik, inventor del cubo, le tomó 1 mes resolver su propio rompecabezas? Esto es porque existen 43 252 003 274 489 856 000 de posibles combinaciones"
      },
      {
        "img": "/assets/blog/mas-rapido-todo-sobre-tu-cpu.webp",
        "link": "https://platzi.com/blog/fundamiento-cpu/",
        "time": "2020",
        "title": "¿Computador Lento?",
        "paragraph": "En este artículo vas aprender el funcionamiento de un procesador de manera sencilla y rápida. Aunque las computadoras y los teléfonos son ya parte de nuestro día a día"
      },
      {
        "img": "/assets/blog/git-y-github.webp",
        "link": "https://medium.com/@padronjosef/entiende-git-y-github-de-una-vez-f24178ecaf1c",
        "time": "2019",
        "title": "Git & GitHub",
        "paragraph": "Para resumir Git es un sistema de control de versiones. Es solo una manera elegante de decir que en vez de guardar una versión de cada archivo, guarda solo los"
      },
      {
        "img": "/assets/blog/mi-camino-a-platzi.webp",
        "link": "https://platzi.com/blog/mi-camino-a-platzi/",
        "time": "2020",
        "title": "Mi Camino A Platzi",
        "paragraph": "Recientemente cumplí mi primer año en Platzi y quiero compartir con ustedes cómo ha sido mi historia estos últimos 3 años en Colombia y cómo me reinventé para poder"
      },
      {
        "img": "/assets/blog/haz-felices-a-tus-usuarios.webp",
        "link": "https://platzi.com/blog/haz-felices-a-tus-usuarios/",
        "time": "2020",
        "title": "Haz Felices A Tus Usuarios",
        "paragraph": "Quizás creas que esta es otra charla de cómo ser bueno en una habilidad con la que pocas personas nacen pero no, dar un buen soporte y hacer felices a tus usuarios es"
      },
      {
        "img": "/assets/blog/videojuegos-2.webp",
        "link": "https://platzi.com/blog/gaming-news/",
        "time": "2020",
        "title": "Gaming News 1",
        "paragraph": "Ya tenemos las reviews y especificaciones de los nuevos procesadores Intel, si bien sigue utilizando la tecnología de 14nm, vienen con muchas mejoras con respecto a la"
      },
      {
        "img": "/assets/blog/videojuegos-1.webp",
        "link": "https://platzi.com/blog/noticias-videojuegos/",
        "time": "2020",
        "title": "Gaming News 2",
        "paragraph": "Si creías que el desarrollo de hardware se iba a detener por la pandemia, Intel y AMD tienen mucho que contarnos. En este post exploraremos cómo la industria del gaming"
      },
      {
        "img": "/assets/blog/platzi-recap.webp",
        "link": "https://platzi.com/blog/recaps/",
        "time": "2020",
        "title": "Platzi Recaps",
        "paragraph": "¿Te gustaría escuchar toda la información del curso en menos de lo que te tardas en escuchar una canción? ¿Quieres que te avisemos cuando este disponible el curso que"
      }
    ]
  },
  "studies": {
    "title": "Todas mis certificaciones",
    "placeholder": "Buscar por nombre",
    "certificates": [
      {
        "id": "carrear1",
        "name": "Frontend Architecture Career",
        "img": "/assets/courses/a-arquitectura-frontend.webp",
        "link": "https://platzi.com/p/padronjosef/ruta/7-arquitecto/diploma/detalle/"
      },
      {
        "id": "carrear2",
        "name": "English School Career",
        "img": "/assets/courses/b-escuela-de-ingles.webp",
        "link": "https://platzi.com/p/padronjosef/ruta/13-idioma-ingles/diploma/detalle/"
      },
      {
        "id": "course1",
        "name": "Introduction to Terminal and Command Line",
        "img": "/assets/courses/1-introduccion-a-terminal-y-linea-de-comandos-2019.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1276-terminal-2019/diploma/detalle/"
      },
      {
        "id": "course2",
        "name": "Introduction to Prototype Design",
        "img": "/assets/courses/2-introduccion-al-diseno-de-prototipos-2018.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1254-prototipado/diploma/detalle/"
      },
      {
        "id": "course3",
        "name": "Introduction to the Creation of Companies and Startups",
        "img": "/assets/courses/3-introduccion-a-la-creacion-de-empresas-y-startups.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1186-creacion-de-empresas/diploma/detalle/"
      },
      {
        "id": "course4",
        "name": "JavaScript Fundamentals course",
        "img": "/assets/courses/4-fundamentos-de-javascript.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1339-fundamentos-javascript/diploma/detalle/"
      },
      {
        "id": "course5",
        "name": "Fundamentals of Software Engineering",
        "img": "/assets/courses/5-fundamentos-de-ingenieria-de-software.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1098-ingenieria/diploma/detalle/"
      },
      {
        "id": "course6",
        "name": "Git and GitHub Professional Course",
        "img": "/assets/courses/6-curso-profesional-de-git-y-github-2017.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1170-git-github-2017-old/diploma/detalle/"
      },
      {
        "id": "course7",
        "name": "React JS Practical Course",
        "img": "/assets/courses/7-curso-practico-de-react-js.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1651-react-ejs/diploma/detalle/"
      },
      {
        "id": "course8",
        "name": "Leaders in Training Course",
        "img": "/assets/courses/8-curso-para-lideres-en-formacion.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1286-liderazgo-basico/diploma/detalle/"
      },
      {
        "id": "course9",
        "name": "Basic Programming Course",
        "img": "/assets/courses/9-curso-gratis-de-programacion-basica.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1050-programacion-basica/diploma/detalle/"
      },
      {
        "id": "course10",
        "name": "WPO - Website Load Optimization Course",
        "img": "/assets/courses/10-curso-de-wpo-optimizacion-de-carga-de-sitios-web.webp",
        "link": "",
        "status": "deleted"
      },
      {
        "id": "course11",
        "name": "Professional Webpack Course",
        "img": "/assets/courses/11-curso-de-webpack-2017.webp",
        "link": "",
        "status": "deleted"
      },
      {
        "id": "course12",
        "name": "Remote Work Course or Telecommuting",
        "img": "/assets/courses/12-curso-de-trabajo-remoto-o-teletrabajo.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1872-teletrabajo-trabajo-remoto/diploma/detalle/"
      },
      {
        "id": "course13",
        "name": "Professional Sass Course",
        "img": "/assets/courses/13-curso-de-sass.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1244-sass/diploma/detalle/"
      },
      {
        "id": "course14",
        "name": "Responsive Design Course",
        "img": "/assets/courses/14-curso-de-responsive-design.webp",
        "link": "https://platzi.com/clases/mobile-first/",
        "status": "deleted"
      },
      {
        "id": "course15",
        "name": "Redux Course by Bedu",
        "img": "/assets/courses/15-curso-de-redux-por-bedu.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1613-redux/diploma/detalle/"
      },
      {
        "id": "course16",
        "name": "Professional React.js Course",
        "img": "/assets/courses/16-curso-de-react.js.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1548-react/diploma/detalle/"
      },
      {
        "id": "course17",
        "name": "Pre work Course: Good Practices and Development Environment",
        "img": "/assets/courses/17-curso-de-prework-buenas-practicas-y-entorno-de-desarrollo-en-macos.webp",
        "link": "https://platzi.com/p/padronjosef/curso/2042-prework-windows/diploma/detalle/"
      },
      {
        "id": "course18",
        "name": "Professional PostCSS Course",
        "img": "/assets/courses/18-curso-de-postcss.webp",
        "link": "",
        "status": "deleted"
      },
      {
        "id": "course19",
        "name": "Personal Brand Course",
        "img": "/assets/courses/19-curso-de-marca-personal.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1220-marca-personal/diploma/detalle/"
      },
      {
        "id": "course20",
        "name": "JQuery to JavaScript course 2018",
        "img": "/assets/courses/20-curso-de-jquery-a-javascript-2018.webp",
        "link": "https://platzi.com/clases/javascript-jquery-2015/",
        "status": "deleted"
      },
      {
        "id": "course21",
        "name": "Introduction to SEO: Search Engine Optimization Course",
        "img": "/assets/courses/21-curso-de-introduccion-a-seo-posicionamiento-en-buscadores.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1622-seo/diploma/detalle/"
      },
      {
        "id": "course22",
        "name": "Introduction to Design Course",
        "img": "/assets/courses/22-curso-de-introduccion-al-diseno.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1228-fundamentos-diseno/diploma/detalle/"
      },
      {
        "id": "course23",
        "name": "Course of Introduction to the Web: History and Operation of the Internet",
        "img": "/assets/courses/23-curso-de-introduccion-a-la-web-historia-y-funcionamiento-de-internet.webp",
        "link": "https://platzi.com/p/padronjosef/curso/2053-introweb/diploma/detalle/"
      },
      {
        "id": "course24",
        "name": "Technical English Course for Professionals",
        "img": "/assets/courses/24-curso-de-ingles-tecnico-para-profesionales.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1188-ingles/diploma/detalle/"
      },
      {
        "id": "course25",
        "name": "Practical English Course: Grammar ",
        "img": "/assets/courses/25-curso-de-ingles-practico-gramatica.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1500-ingles-2/diploma/detalle/"
      },
      {
        "id": "course26",
        "name": "Practical English Course: Fundamentals",
        "img": "/assets/courses/26-curso-de-ingles-practico-fundamentos.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1499-ingles-1/diploma/detalle/"
      },
      {
        "id": "course27",
        "name": "Practical English Course: Conversational",
        "img": "/assets/courses/27-curso-de-ingles-practico-conversacion.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1501-ingles-facil-speaking/diploma/detalle/"
      },
      {
        "id": "course28",
        "name": "Basic English Course Diploma: Grammar",
        "img": "/assets/courses/28-curso-de-ingles-basico-gramatica.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1370-ingles-gramatica/diploma/detalle/"
      },
      {
        "id": "course29",
        "name": "Basic English Course: Fundamentals",
        "img": "/assets/courses/29-curso-de-ingles-basico-fundamentos.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1358-ingles-basico/diploma/detalle/"
      },
      {
        "id": "course30",
        "name": "Basic English Course: Grammar",
        "img": "/assets/courses/30-curso-de-ingles-basico-gramatica.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1370-ingles-gramatica/diploma/detalle/"
      },
      {
        "id": "course31",
        "name": "https://platzi.com/p/padronjosef/curso/1492-html-css-2019/diploma/detalle/",
        "img": "/assets/courses/31-curso-de-html-y-css.webp",
        "link": "HTML and CSS course",
        "status": "deleted"
      },
      {
        "id": "course32",
        "name": "Firebase For Web Course",
        "img": "/assets/courses/32-curso-de-firebase-para-web.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1435-firebase-web/diploma/detalle/"
      },
      {
        "id": "course33",
        "name": "Personal Finance Course",
        "img": "/assets/courses/33-curso-de-finanzas-personales-2017.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1190-finanzas-personales/diploma/detalle/",
        "status": "old"
      },
      {
        "id": "course34",
        "name": "Course of Strategies to Learn Online Effectively",
        "img": "/assets/courses/34-curso-de-estrategias-para-aprender-en-linea-efectivamente.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1608-aprender/diploma/detalle/"
      },
      {
        "id": "course35",
        "name": "Interface Design and UX Course",
        "img": "/assets/courses/35-curso-de-diseno-de-interfaces-y-ux-2017.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1140-diseno-interfaces-ux-2017/diploma/detalle/",
        "status": "old"
      },
      {
        "id": "course36",
        "name": "Web Development Course Online",
        "img": "/assets/courses/36-curso-de-desarrollo-web-online.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1492-course/diploma/detalle/"
      },
      {
        "id": "course37",
        "name": "CSS Grid Layout Course",
        "img": "/assets/courses/37-curso-de-css-grid-layout-2017.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1229-css-grid-layout-2017/diploma/detalle/",
        "status": "old"
      },
      {
        "id": "course38",
        "name": "Video game Creation Course",
        "img": "/assets/courses/38-curso-de-creacion-de-videojuegos.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1062-creacion-videojuegos/diploma/detalle/"
      },
      {
        "id": "course39",
        "name": "Online Communication with Slack Course",
        "img": "/assets/courses/39-curso-de-comunicacion-online-con-slack-2018.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1399-slack-2018/diploma/detalle/"
      },
      {
        "id": "course40",
        "name": "Bots with Facebook Messenger Course",
        "img": "/assets/courses/40-curso-de-bots-con-facebook-messenger.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1355-bots-fb/diploma/detalle/"
      },
      {
        "id": "course41",
        "name": "Professional Bootstrap Course",
        "img": "/assets/courses/41-curso-de-bootstrap.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1331-bootstrap/diploma/detalle/"
      },
      {
        "id": "course42",
        "name": "Customer Service and User Support Course",
        "img": "/assets/courses/42-curso-de-atencion-al-cliente-y-soporte-a-usuarios.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1282-atencion-cliente/diploma/detalle/"
      },
      {
        "id": "course43",
        "name": "Web Animations Course",
        "img": "/assets/courses/43-curso-de-animaciones-para-la-web.webp",
        "link": "",
        "status": "deleted"
      },
      {
        "id": "course44",
        "name": "Professional Adobe XD Course",
        "img": "/assets/courses/44-curso-de-adobe-xd-2017.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1125-adobe-xd-2017/diploma/detalle/",
        "status": "old"
      },
      {
        "id": "course45",
        "name": "Basic JavaScript Course",
        "img": "/assets/courses/45-curso-basico-de-javascript.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1814-basico-javascript/diploma/detalle/"
      },
      {
        "id": "course46",
        "name": "How to Prepare Professionally for the Future",
        "img": "/assets/courses/46-como-prepararte-profesionalmente-para-el-futuro.webp",
        "link": "https://platzi.com/p/padronjosef/curso/1257-futuro-profesional/diploma/detalle/"
      },
      {
        "id": "course47",
        "name": "HTML5 From Scratch. Edition 2020",
        "img": "/assets/courses/31-curso-de-html-y-css.webp",
        "link": "https://www.udemy.com/course/html5-edicion-2020/",
        "status": "udemy"
      },
      {
        "id": "course48",
        "name": "CSS From Scratch. Edition 2020",
        "img": "/assets/courses/37-curso-de-css-grid-layout-2017.webp",
        "link": "https://www.udemy.com/course/css-edicion-2020/",
        "status": "udemy"
      },
      {
        "id": "course49",
        "name": "JavaScript From Scratch. Edition 2020",
        "img": "/assets/courses/45-curso-basico-de-javascript.webp",
        "link": "https://www.udemy.com/course/curso-de-javascript-2020/",
        "status": "udemy"
      }
    ]
  },
  "footer": {
    "span": "¿Qué es lo próximo?",
    "title": "VAMOS A CREAR ALGO GRANDE",
    "message": "Si te gusta mi trabajo y tienes algún proyecto interesante en el que trabajar, envíame un mail o contáctame a través de mis redes sociales.",
    "cta": "Pongámonos en contacto",
    "madeBy": "© Hecho con 🤍 por Gaiden",
    "social": [
      {
        "name": "Facebook",
        "img": "/assets/social/facebook.svg",
        "link": "https://www.facebook.com/padronjosef/"
      },
      {
        "name": "LinkedIn",
        "img": "/assets/social/linkedin.svg",
        "link": "https://www.linkedin.com/in/padronjosef/"
      },
      {
        "name": "Platzi",
        "img": "/assets/social/platzi.svg",
        "link": "https://platzi.com/p/padronjosef/"
      },
      {
        "name": "GitHub",
        "img": "/assets/social/github.svg",
        "link": "https://github.com/padronjosef"
      },
      {
        "name": "Behance",
        "img": "/assets/social/behance.svg",
        "link": "https://www.behance.net/josepadron"
      }
    ]
  }
} satisfies Dictionary;
