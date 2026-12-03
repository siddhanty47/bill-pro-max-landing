import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import Features from "@/components/Features/Features";
import AlsoIncluded from "@/components/AlsoIncluded/AlsoIncluded";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <AlsoIncluded />
      </main>
      <Footer showcase />
    </>
  );
}
