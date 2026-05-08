import Link from "next/link";

const posts = [
  {
    thumb: "/assets/images/page-7/blog/blog-thumb-1.png",
    avatar: "/assets/images/page-7/blog/avatar-1.png",
    title: "How to build a pitch deck that actually gets funded.",
    author: "Zubayer Al Hasan",
    date: "11 Jan 2025",
  },
  {
    thumb: "/assets/images/page-7/blog/blog-thumb-2.png",
    avatar: "/assets/images/page-7/blog/avatar-2.png",
    title: "From mvp to market fit: lessons from the portfolio.",
    author: "Zubayer Al Hasan",
    date: "11 Jan 2025",
  },
  {
    thumb: "/assets/images/page-7/blog/blog-thumb-3.png",
    avatar: "/assets/images/page-7/blog/avatar-3.png",
    title: "The rise of climate tech: where the smart money is going.",
    author: "Zubayer Al Hasan",
    date: "11 Jan 2025",
  },
];

export default function Blog() {
  return (
    <section className="blog-8 section section-padding-top-bottom">
      <div className="container">
        <div className="flex flex-wrap gap-4 justify-between items-end">
          <div className="w-full lg:w-[55%] xl:w-[48%]">
            <div className="section-header v2 blog-8__header header-left">
              <span className="section-highlight orvio_title_anim">Blog</span>
              <h2 className="section-title split-text effect-blur-fade">EXPLORE WHAT&apos;S GOING ON INTO CRAFTY.</h2>
            </div>
          </div>
          <div className="w-auto">
            <div className="section-header v2 blog-8__header header-right">
              <Link className="orvio-btn14 fade-anim" data-direction="top" href="#">
                <span className="text">Explore All</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-8 row-padding-top">
          {posts.map((p) => (
            <div key={p.title} className="w-full md:w-[calc(50%-16px)] lg:w-[calc(33.333%-22px)]">
              <div className="blog-8__item">
                <Link className="blog-thumb" href="#">
                  <img src={p.thumb} alt="blog-thumb" className="w-100" />
                </Link>
                <div className="blog-content">
                  <div className="blog-title">
                    <Link href="#">{p.title}</Link>
                  </div>
                  <div className="author">
                    <div className="author-thumb">
                      <img src={p.avatar} alt="avatar" />
                    </div>
                    <div className="author-content">
                      <h6 className="author-title">{p.author}</h6>
                      <span className="post-date">{p.date}</span>
                    </div>
                  </div>
                  <Link className="orvio-btn14 v4" href="#">
                    <span className="text">Get Started</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
