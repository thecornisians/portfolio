import SEO from "../components/SEO";
import Navbar from "../components/Navbar";
import BlogPosts from "../components/Blog";
import { getSortedPostsData } from "../lib/posts";

import Footer from "../components/Footer";


export async function getStaticProps() {
  const allPostsData = getSortedPostsData();
  return {
    props: {
      allPostsData,
    },
  };
}

export default function Blog({ allPostsData }) {
  return (
    <div className="min-h-screen">
      <SEO
        title="Writing & Essays"
        description="Essays, algorithmic deep-dives, and technical notes on software engineering, architecture, and product building by Cornelius Owusu-Ansah."
        canonical="/blog"
      />
      <Navbar />
      <main><BlogPosts articles={allPostsData} page /></main>
      <Footer />
    </div>
  );
}
