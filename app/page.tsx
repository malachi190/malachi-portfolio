import Contact from "./components/contact";
import Experience from "./components/experience";
import Hero from "./components/hero";
import SiteFooter from "./components/site-footer";
import SiteHeader from "./components/site-header";
import Stack from "./components/stack";
import Work from "./components/work";

export default function Home() {
  return (
    <>
      <div className="shell">
        <SiteHeader />
      </div>
      <main id="main-content">
        <div className="shell">
          <Hero />
        </div>
        <Work />
        <Stack />
        <Experience />
        <Contact email="malachiokpleya@gmail.com" />
      </main>
      <SiteFooter />
    </>
  );
}
