import SEO, { PERSON_ID, SITE_URL } from "../components/SEO";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AllProjects from "../components/AllProjects";
import { projects } from "../lib/projects";

const projectList = {
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/portfolio#page`,
  url: `${SITE_URL}/portfolio`,
  name: "Projects by Cornelius Owusu-Ansah",
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: projects.length,
    itemListElement: projects.map(({ title, what, image, live, source }, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: title,
        description: what,
        image: SITE_URL + image,
        url: live || source || undefined,
        creator: { "@id": PERSON_ID },
      },
    })),
  },
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen">
      <SEO
        title="Projects by Cornelius Owusu-Ansah, Software Engineer"
        description={`${projects.length} projects by Cornelius Owusu-Ansah: booking platforms, fashion stores, agency sites and portfolios, including Gaderin and Commodity / Couture.`}
        canonical="/portfolio"
        extraData={[projectList]}
      />
      <Navbar />
      <main>
        <AllProjects />
      </main>
      <Footer />
    </div>
  );
}
