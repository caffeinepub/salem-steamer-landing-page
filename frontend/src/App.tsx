import Header from './components/Header';
import Hero from './components/Hero';
import CredentialsBar from './components/CredentialsBar';
import WhatSetsUsApart from './components/WhatSetsUsApart';
import SalemSteamerMethod from './components/SalemSteamerMethod';
import DiscretionLegacy from './components/DiscretionLegacy';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-offwhite font-montserrat">
      <Header />
      <main>
        <Hero />
        <CredentialsBar />
        <WhatSetsUsApart />
        <SalemSteamerMethod />
        <DiscretionLegacy />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
