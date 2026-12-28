import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import About from "../components/About";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <SEO
        title="About Cornelius Owusu-Ansah, Software Engineer in Accra"
        description="Cornelius Owusu-Ansah is a software engineer and founder from Accra, Ghana, building Gaderin and digital products with React, Next.js and Node.js."
        canonical="/about"
      />
      <Navbar />
      <main>
        <About />
      </main>
      <Footer />
    </div>
  );
}
