import Link from "next/link";
import { FaInstagram, FaBehance } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const members = [
  { name: "haden molk", role: "senior developer", img: "/assets/images/page-5/team/team-1.png" },
  { name: "thomas d. finlan", role: "lead designer", img: "/assets/images/page-5/team/team-2.png" },
  { name: "loren dong lee", role: "ceo & founder", img: "/assets/images/page-5/team/team-3.png" },
  { name: "dipally helana", role: "java developer", img: "/assets/images/page-5/team/team-4.png" },
];

const ThumbShape = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="100" height="44" viewBox="0 0 100 44" fill="none">
    <rect opacity="0.12" x="14.2854" y="0.199219" width="14.2857" height="14.2894" fill="currentColor" />
    <rect x="14.2854" y="29.0352" width="14.2857" height="14.2894" fill="currentColor" />
    <rect x="57.1431" y="14.6172" width="14.2857" height="14.2894" fill="currentColor" />
    <rect y="14.6172" width="14.2857" height="14.2894" fill="currentColor" />
    <rect x="42.8569" y="0.199219" width="14.2857" height="14.2894" fill="currentColor" />
    <rect opacity="0.12" x="42.8569" y="29.0352" width="14.2857" height="14.2894" fill="currentColor" />
    <rect opacity="0.12" x="28.5713" y="14.6172" width="14.2857" height="14.2894" fill="currentColor" />
    <rect opacity="0.12" x="71.4285" y="0.199219" width="14.2857" height="14.2894" fill="currentColor" />
    <rect x="71.4285" y="29.0352" width="14.2857" height="14.2894" fill="currentColor" />
    <rect opacity="0.12" x="85.7144" y="14.6172" width="14.2857" height="14.2894" fill="currentColor" />
  </svg>
);

export default function Team() {
  return (
    <section className="team-7 section section-padding-top-bottom move-box-wrap">
      <span className="leap-1 move-item"></span>
      <span className="leap-2 move-item"></span>
      <span className="leap-3 move-item"></span>
      <img src="/assets/images/page-7/team/shape-1.png" alt="shape" className="shape-1" />
      <div className="container">
        <div className="flex flex-wrap">
          <div className="w-full mx-auto">
            <div className="section-header v2">
              <span className="section-highlight">Our Experts</span>
              <h2 className="section-title orvio_title_anim">OUR TEAM MEMBERS</h2>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-y-8 gap-x-3 md:gap-x-4 row-padding-top">
          {members.map((m) => (
            <div key={m.name} className="w-full sm:w-[calc(50%-6px)] lg:w-[calc(33.333%-10px)] xl:w-[calc(25%-12px)]">
              <div className="team-7__item">
                <div className="item-thumb">
                  <img src={m.img} alt="team-member" className="w-100" />
                  <div className="thumb-shape"><ThumbShape /></div>
                  <div className="social-share-5">
                    <ul>
                      <li><a href="#"><FaInstagram /></a></li>
                      <li><a href="#"><FaBehance /></a></li>
                      <li><a href="#"><FaXTwitter /></a></li>
                    </ul>
                  </div>
                  <Link className="item-link" href="#"></Link>
                </div>
                <div className="item-content">
                  <h5 className="title line-clamp-1"><Link href="#">{m.name}</Link></h5>
                  <span className="designation">{m.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap row-padding-top">
          <div className="w-full text-center">
            <Link className="orvio-btn10 v4" href="#">See All Team Member</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
