import React from 'react';
import AOS from 'aos';
import { ContextProvider } from '/src/context';
import { BurgerBtn, Header, Main, About, Stack, Portfolio, Studies, Blog, Footer } from './components';
import './assets/style.scss';

const App = () => {
  AOS.init();

  return (
    <ContextProvider>
      <div id='theme' className='theme theme--animation'>
        <BurgerBtn />
        <Header />
        <Main />
        <About />
        <Stack />
        <Portfolio />
        <Blog />
        <Studies />
        <Footer />
      </div>
    </ContextProvider>
  );
};

export default App;
