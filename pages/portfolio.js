import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AllProjects from "../components/AllProjects";

export default function PortfolioPage() {
  return (
    <div className="min-h-screen">
      <SEO
        title="Projects"
        description="Explore engineering projects, web applications, and digital platforms built by Cornelius Owusu-Ansah."
        canonical="/portfolio"
      />
      <Navbar />
      <main>
        <AllProjects />
      </main>
      <Footer />
    </div>
  );
}
