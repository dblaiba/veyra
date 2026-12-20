import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import BrandIdea from './components/BrandIdea.jsx';
import CreativeDirection from './components/CreativeDirection.jsx';
import LogoDevelopment from './components/LogoDevelopment.jsx';
import VisualIdentity from './components/VisualIdentity.jsx';
import Products from './components/Products.jsx';
import Accessories from './components/Accessories.jsx';
import Packaging from './components/Packaging.jsx';
import BrandInAction from './components/BrandInAction.jsx';
import Closing from './components/Closing.jsx';
import Cta from './components/Cta.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <BrandIdea />
        <CreativeDirection />
        <LogoDevelopment />
        <VisualIdentity />
        <Products />
        <Accessories />
        <Packaging />
        <BrandInAction />
        <Closing />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
