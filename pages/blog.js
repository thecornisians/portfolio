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
        title="Writing by Cornelius Owusu-Ansah"
        description="Essays and technical notes by Cornelius Owusu-Ansah on software engineering, algorithms, building products and starting things."
        canonical="/blog"
      />
      <Navbar />
      <main><BlogPosts articles={allPostsData} page /></main>
      <Footer />
    </div>
  );
}
