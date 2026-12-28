import { ArrowRight, ArrowUpRight } from "lucide-react";
import Date from "./Date";

const elsewhere = [
  {
    title: "A Simple Introduction to MVC Architecture",
    note: "Slides",
    link: "https://docs.google.com/presentation/d/1jdN7KdOwbqepRAbr9qS1e5Z8ggfd_FOqg__I1UHWJgQ/edit#slide=id.g1385ac14774_2_117",
  },
  {
    title: "The Fear of Starting Anything in Life",
    note: "Substack",
    link: "https://cowans.substack.com/p/the-fear-of-starting-anything-in",
  },
];

export default function BlogPosts({ articles, page = false }) {
  const Title = page ? "h1" : "h2";
  return (
    <section className={`wrap ${page ? "page" : "section"}`} id="writing">
      <div className="section-title">
        <Title>Writing</Title>
        <a className="link" href="https://cowans.substack.com">
          More on Substack
        </a>
      </div>
      <div className="posts">
        {articles.map(({ id, title, date }) => (
          <a key={id} href={`/blog/${id}`}>
            <span>{title}</span>
            <small>
              <Date dateString={date} />
            </small>
            <ArrowRight size={22} aria-hidden="true" />
          </a>
        ))}
        {elsewhere.map(({ title, note, link }) => (
          <a key={link} href={link} target="_blank" rel="noreferrer">
            <span>{title}</span>
            <small>{note}</small>
            <ArrowUpRight size={22} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
