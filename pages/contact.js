import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import Form from "../components/Form";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <div className="min-h-screen">
      <SEO
        title="Contact"
        description="Get in touch with Cornelius Owusu-Ansah for software engineering opportunities, product leadership, and collaboration."
        canonical="/contact"
      />
      <Navbar />
      <main>
        <Form />
      </main>
      <Footer />
    </div>
  );
}
