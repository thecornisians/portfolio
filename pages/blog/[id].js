import SEO, { SITE_URL } from "../../components/SEO";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { getAlllPostIds, getPostData } from "../../lib/posts";
import Date from "../../components/Date";
import Link from "next/link";

export default function Post({ postData }) {
  return (
    <div className="min-h-screen">
      <SEO
        title={postData.title}
        description={postData.shortDescription}
        canonical={`/blog/${postData.id}`}
        ogType="article"
        publishedTime={postData.date}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: postData.title,
          description: postData.shortDescription,
          datePublished: postData.date,
          mainEntityOfPage: `${SITE_URL}/blog/${postData.id}`,
          image: `${SITE_URL}/og.png`,
          author: {
            "@type": "Person",
            name: "Cornelius Owusu-Ansah",
            url: SITE_URL,
          },
          publisher: {
            "@type": "Person",
            name: "Cornelius Owusu-Ansah",
          },
        }}
      />
      <Navbar />

      <main className="wrap page article">
        <Link href="/blog">
          <a className="link">All writing</a>
        </Link>
        <h1>{postData.title}</h1>
        <p className="date">
          <Date dateString={postData.date} />
        </p>
        <div
          className="article-content"
          dangerouslySetInnerHTML={{ __html: postData.contentHtml }}
        />
      </main>

      <Footer />
    </div>
  );
}

export async function getStaticPaths() {
  const paths = getAlllPostIds();
  return {
    paths,
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const postData = await getPostData(params.id);
  return {
    props: {
      postData,
    },
  };
}
