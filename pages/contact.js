import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import Form from "../components/Form";
import Footer from "../components/Footer";

export default function Contact() {
  return (
    <div className="min-h-screen">
      <SEO
        title="Contact Cornelius Owusu-Ansah"
        description="Have a project in mind? Get in touch with Cornelius Owusu-Ansah, a software engineer and founder based in Accra, Ghana."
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
