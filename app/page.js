import Header from "./components/Header";
import Hero from "./components/Hero";
import Trainings from "./components/Trainings";
import Day from "./components/Day";
import Stay from "./components/Stay";
import Teachers from "./components/Teachers";
import Voices from "./components/Voices";
import Book from "./components/Book";
import Footer from "./components/Footer";
import Dialogs from "./components/Dialogs";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Motion from "./components/Motion";

export default function Home() {
  return (
    <>
      <a className="skip" href="#trainings">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Trainings />
        <Day />
        <Stay />
        <Teachers />
        <Voices />
        <Book />
      </main>
      <Footer />
      <WhatsAppFloat />
      <Dialogs />
      <Motion />
    </>
  );
}
