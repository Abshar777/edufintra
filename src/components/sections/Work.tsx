import Link from "next/link";

const works = [
  { number: "//01", title: "FOREX TRADING ", tag: "Pennidrop", thumb: "/assets/images/page-7/work/work-thumb-1.png" },
  { number: "//02", title: "CRYPTO TRADING ", tag: "Fudtraka", thumb: "/assets/images/page-7/work/work-thumb-2.png" },
  { number: "//03", title: "STOCKS & INDICES TRADING", tag: "Alumnihub", thumb: "/assets/images/page-7/work/work-thumb-3.png" },
  { number: "//04", title: "COMMODITIES TRADING", tag: "Personal For LAB+", thumb: "/assets/images/page-7/work/work-thumb-4.png" },
];

export default function Work() {
  return (
    <section className="work-8 section section-padding-top-bottom">
      <div className="container">
        <div className="flex flex-wrap gap-4 justify-between items-end">
          <div className="w-full lg:w-[55%] xl:w-[48%]">
            <div className="section-header v2 header-left">
              <span className="section-highlight orvio_title_anim">Our Courses</span>
              <h2 className="section-title split-text effect-blur-fade">EXPLORE ALL THE EXCLUSIVE PROJECT</h2>
            </div>
          </div>
          <div className="w-auto">
            <div className="section-header v2 header-right">
              <Link className="orvio-btn14 v2 fade-anim" data-direction="top" href="#">
                <span className="text">View All Works</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap row-padding-top">
          <div className="w-full">
            <div className="work-8__items-wrapper">
              {works.map((w) => (
                <div key={w.number} className="work-8__item">
                  <div className="item-thumb">
                    <img src={w.thumb} alt="work-thumb" className="w-100" data-speed="0.8" />
                  </div>
                  <div className="item-content">
                    <div className="item-header">
                      <span className="item-number">{w.number}</span>
                      <h4 className="item-title"><Link href="#">{w.title}</Link></h4>
                      <span className="tag">{w.tag}</span>
                    </div>
                    <div className="item-footer">
                      <Link className="orvio-btn14 fade-anim" data-direction="bottom" href="#">
                        <span className="text">Get Started</span>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
