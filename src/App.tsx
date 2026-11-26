import { lazy, Suspense } from "react";
import { MotionConfig } from "motion/react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Services from "./components/Services";
import Lab from "./components/Lab";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Divider } from "./components/motion-kit";

const NotFound = lazy(() => import("./components/NotFound"));

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const isHome = path === "/" || path === "/index.html";

  return (
    <MotionConfig reducedMotion="user">
      <Header home={isHome} />
      {isHome ? (
        <>
          <main>
            <Hero />
            <Divider />
            <Work />
            <Divider />
            <Services />
            <Lab />
            <About />
            <Divider />
            <Contact />
          </main>
          <Footer />
        </>
      ) : (
        <Suspense fallback={<div className="skeleton min-h-[100svh]" aria-busy="true" aria-label="Loading" />}>
          <NotFound />
        </Suspense>
      )}
    </MotionConfig>
  );
}
