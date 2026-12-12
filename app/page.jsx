import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Watch from "@/components/Watch";
import Endurance from "@/components/Endurance";
import Hosted from "@/components/Hosted";
import Voices from "@/components/Voices";
import Media from "@/components/Media";
import Topics from "@/components/Topics";
import Story from "@/components/Story";
import { Ledger, Events, Quotes } from "@/components/Record";
import Gallery from "@/components/Gallery";
import Follow from "@/components/Follow";
import Book from "@/components/Book";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Services />
        <Hosted />
        <Voices />
        <Watch />
        <Endurance />
        <Media />
        <Topics />
        <Story />
        <Ledger />
        <Events />
        <Quotes />
        <Gallery />
        <Follow />
        <Book />
      </main>
      <Footer />
    </>
  );
}
