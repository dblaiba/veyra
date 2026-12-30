import { lazy, Suspense } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Footer from './components/Footer.jsx';

const BrandIdea = lazy(() => import('./components/BrandIdea.jsx'));
const CreativeDirection = lazy(() => import('./components/CreativeDirection.jsx'));
const LogoDevelopment = lazy(() => import('./components/LogoDevelopment.jsx'));
const VisualIdentity = lazy(() => import('./components/VisualIdentity.jsx'));
const Products = lazy(() => import('./components/Products.jsx'));
const Accessories = lazy(() => import('./components/Accessories.jsx'));
const Packaging = lazy(() => import('./components/Packaging.jsx'));
const BrandInAction = lazy(() => import('./components/BrandInAction.jsx'));
const Closing = lazy(() => import('./components/Closing.jsx'));
const Cta = lazy(() => import('./components/Cta.jsx'));

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Suspense fallback={null}>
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
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
