import Link from "next/link";

const services = [
  {
    number: "//01",
    title: "FOREX TRADING ",
    desc: "Learn to trade currencies and make profits in the global foreign exchange market.",
    thumb: "/assets/images/page-7/services/service-item-thumb-1.png",
  },
  {
    number: "//02",
    title: "CRYPTO TRADING ",
    desc: "Master digital asset trading and navigate the future of finance with confidence.",
    thumb: "/assets/images/page-7/services/service-item-thumb-2.png",
  },
  {
    number: "//03",
    title: "STOCKS & INDICES TRADING",
    desc: "Trade stocks and indices with smart strategies. Learn to pick winners and build wealth in the stock market.",
    thumb: "/assets/images/page-7/services/service-item-thumb-3.png",
  },
  {
    number: "//04",
    title: "COMMODITIES TRADING",
    desc: "Trade oil, gold, silver, and other commodities. Learn to profit from global market movements.",
    thumb: "/assets/images/page-7/services/service-item-thumb-4.png",
  },
];

export default function Services() {
  return (
    <section className="service-8 section section-padding-top-bottom">
      <div className="container">
        <div className="flex flex-wrap gap-4 justify-between items-end">
          <div className="w-full lg:w-[55%] xl:w-[48%]">
            <div className="section-header v2 service-8__header header-left">
              <span className="section-highlight tp_text_invert">Our Services</span>
              <h2 className="section-title  split-text effect-blur-fade">OUR AREA OF EXPERTISE</h2>
              <p className="orvio_title_anim">
                Each piece is meticulously tailored to reflect the client&apos;s essence,
                blending timeless craftsmanship with modern trends
              </p>
            </div>
          </div>
          <div className="w-auto">
            <div className="section-header v2 service-8__header header-right">
              <Link className="orvio-btn14 v2 fade-anim" data-direction="top" href="#">
                <span className="text">View All Services</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="container">
        <div className="flex flex-wrap row-padding-top fade-right-section">
          <div className="w-full">
            {services.map((s) => (
              <div key={s.number} className="service-2__item v3 fade-right-item">
                <span className="service-number">{s.number}</span>
                <h3 className="service-title">
                  <Link data-text={s.title} href="#">{s.title}</Link>
                </h3>
                <p>{s.desc}</p>
                <div className="service-thumb">
                  <img src={s.thumb} alt="service-item-thumb" className="w-100" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
