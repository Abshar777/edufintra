import Preloader from "@/components/Preloader";
import ScrollTop from "@/components/ScrollTop";
import OffcanvasSidebar from "@/components/OffcanvasSidebar";
import Header from "@/components/Header";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Brands from "@/components/sections/Brands";
import Work from "@/components/sections/Work";
import Team from "@/components/sections/Team";
import Testimonial from "@/components/sections/Testimonial";
import Faq from "@/components/sections/Faq";
import Blog from "@/components/sections/Blog";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <ScrollTop />
      <OffcanvasSidebar />

      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Header />
          <main>
            <Hero />
            <About />
            <Services />
            {/* <Brands /> */}
            <Work />
            {/* <Team /> */}
            {/* <Testimonial /> */}
            <Faq />
            <Blog />
          </main>
          <Footer />
        </div>
      </div>  
    </>
  );
}
