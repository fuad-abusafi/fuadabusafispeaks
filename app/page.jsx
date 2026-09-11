import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Watch from "@/components/Watch";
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
        <Watch />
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
