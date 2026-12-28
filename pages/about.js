import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import About from "../components/About";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <SEO
        title="About"
        description="Cornelius Owusu-Ansah is a Ghanaian software engineer and entrepreneur with 5+ years of experience building digital products and leading engineering."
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
