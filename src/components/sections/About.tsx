import Link from "next/link";


export default function About() {
  return (
    <div className=" relative px-[.5rem] w-screen h-full">
      <section id="about-section" className="about-7 section section-padding-top-bottom">
        <div className="container">
          <div className="flex flex-wrap gap-4 justify-between">
            <div className="w-full lg:w-[32%]">
              <div className="section-header v2 about-7__content left-content">
                <span className="section-highlight split-text effect-blur-fade">About Us</span>
                {/* <div className="shape"><PixelShape /></div> */}
                <p>
                  Practical, Industry Ready Courses Taught by Experts Instructors. Flexible Learning That Fits Your Life.
                </p>
                <Link className="orvio-btn14 v3 fade-anim" data-direction="bottom" href="#">
                  <span className="text">Read More</span>
                </Link>
              </div>
            </div>
            <div className="w-full lg:w-[64%]">
              <div className="section-header v2 about-7__content right-content">
                <span className="section-sub-title">A new type of design model</span>
                <h2 className="section-title tp_text_invert">
PLATFORM THAT HELPS CURIOUS MIND LEARN FASTER BUILD SKILLS AND SUCCEED ANYWHERE
                </h2>
                {/* <div className="since-year">
                <video autoPlay loop muted playsInline>
                  <source src="/assets/videos/home_two/about.mp4" type="video/mp4" />
                </video>
                <h3 className="year">
                  <svg>
                    <defs>
                      <mask id="text-mask">
                        <rect width="100%" height="100%" fill="white" />
                        <text className="svg-mask-text" dominantBaseline="middle" textAnchor="middle" fill="black">2016</text>
                      </mask>
                    </defs>
                    <rect width="100%" height="100%" fill="currentColor" mask="url(#text-mask)" />
                  </svg>
                </h3>
              </div> */}
              </div>
            </div>
          </div>
          <img src="/assets/images/page-7/faq/faq-bg-shape.png" alt="" className="about-bg-shape" />
        </div>
      </section>
    </div>
  );
}
