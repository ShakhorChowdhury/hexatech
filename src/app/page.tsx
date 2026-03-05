
import Hero from "../components/sections/Hero";
import Navbar from "@/components/layout/Navbar";
import Project from "@/components/sections/Projects";
import ServiceSection from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import CtaBanner from "@/components/sections/ctaBanner";
import Footer from "@/components/layout/Footer";
import CtaBanner2 from "@/components/sections/ctaBanner2";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <Hero />
      <ServiceSection />
      <Process />
      <Project/>
     {/* <CtaBanner /> */} 
      <CtaBanner2 />
      <Footer/>
    </div>
  );
}
