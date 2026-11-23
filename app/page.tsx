import Contact from "./components/contact";
import Experience from "./components/experience";
import Hero from "./components/hero";
import SiteHeader from "./components/site-header";
import LatestNotes from "./notes/components/latest-notes";
import SelectedWork from "./components/selected-work";
import SiteFooter from "./components/site-footer";
import Stack from "./components/stack";

export default function Home() {
  return (
    <div className="page-shell" id="top">
      <SiteHeader />
      <main>
        <Hero />
        <SelectedWork />
        <Experience />
        <Stack />
        <LatestNotes />
        <Contact email="malachiokpleya@gmail.com" />
      </main>
      <SiteFooter />
    </div>
  );
}
