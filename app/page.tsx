import Contact from "./components/contact";
import Experience from "./components/experience";
import Hero from "./components/hero";
import LatestNotes from "./notes/components/latest-notes";
import SelectedWork from "./components/selected-work";
import SiteFooter from "./components/site-footer";
import Stack from "./components/stack";

export default function Home() {
  return (
    <>
      <main id="main-content">
        <Hero />
        <SelectedWork />
        <Experience />
        <Stack />
        <LatestNotes />
        <Contact email="malachiokpleya@gmail.com" />
      </main>
      <SiteFooter />
    </>
  );
}
