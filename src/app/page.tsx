import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import Features from "@/components/Features/Features";
import AlsoIncluded from "@/components/AlsoIncluded/AlsoIncluded";
import DeviceMorph from "@/components/DeviceMorph/DeviceMorph";
import Faq from "@/components/Faq/Faq";
import Contact from "@/components/Contact/Contact";
import Closing from "@/components/Closing/Closing";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <AlsoIncluded />
        <DeviceMorph />
        <Faq />
        <Contact />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
