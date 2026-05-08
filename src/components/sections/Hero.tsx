import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero-seven section section-padding-top-bottom">
      <div className="container large-container lines-group" data-gap="18"></div>
      <div className="container">
        <div className="flex flex-wrap">
          <div className="w-full">
            <div  className="hero-seven__content row-padding-bottom">
       
              <h1 className="title  split-text effect-blur-fade">
                <span>LEARN&nbsp;SMARTER </span>{" "}
                <span>
                  SUCCEED {" "}
                  <i>
                    <svg xmlns="http://www.w3.org/2000/svg" width="73" height="60" viewBox="0 0 73 60" fill="none">
                      <path d="M46.2925 0.975586C49.7214 0.975637 53.1168 1.73829 56.2847 3.2207C59.4527 4.70322 62.3316 6.87687 64.7563 9.61621C67.1809 12.3555 69.1043 15.6075 70.4165 19.1865C71.7287 22.7656 72.4038 26.6016 72.4038 30.4756C72.4038 34.3496 71.7287 38.1856 70.4165 41.7646C69.1043 45.3437 67.181 48.5957 64.7563 51.335C62.3316 54.0743 59.4527 56.2479 56.2847 57.7305C53.1168 59.2129 49.7214 59.9755 46.2925 59.9756V41.6191C45.2993 44.0228 43.9911 46.2211 42.4136 48.126C40.494 50.4439 38.2146 52.2827 35.7065 53.5371C33.1987 54.7914 30.5109 55.4374 27.7964 55.4375V37.1816C27.672 37.5548 27.5384 37.9251 27.3931 38.291C26.4089 40.7689 24.9665 43.0205 23.1479 44.917C21.3294 46.8134 19.1704 48.3174 16.7944 49.3438C14.4185 50.3701 11.872 50.8984 9.30029 50.8984V39.0947C8.99167 39.6386 8.65501 40.1549 8.28955 40.6377C7.27925 41.9722 6.0793 43.0317 4.75928 43.7539C3.43943 44.476 2.02476 44.8476 0.596191 44.8477V16.1035C2.02475 16.1035 3.43944 16.4752 4.75928 17.1973C6.0793 17.9195 7.27925 18.9789 8.28955 20.3135C8.65485 20.796 8.99178 21.3119 9.30029 21.8555V10.0527C11.872 10.0528 14.4185 10.5811 16.7944 11.6074C19.1704 12.6338 21.3294 14.1378 23.1479 16.0342C24.9665 17.9306 26.4089 20.1823 27.3931 22.6602C27.5383 23.0258 27.6721 23.3957 27.7964 23.7686V5.51367C30.5109 5.51373 33.1987 6.15975 35.7065 7.41406C38.2146 8.6685 40.494 10.5073 42.4136 12.8252C43.9909 14.7298 45.2994 16.9277 46.2925 19.3311V0.975586Z" fill="currentColor" />
                    </svg>
                  </i>
                  <span className="highlight">ANYWHERE</span>
                </span>
              </h1>
              <p>
                EduFintra empowers you to take control of your finances with personalized education and smart tools.
              </p>
              <Link className="hero-btn" href="#">EXPLORE COURSE</Link>
              <a href="#about-section" className="section-jump"></a>
            </div>
            {/* <div className="hero-seven__thumb">
              <div  style={{width:"90%"}} className="thumb-wrapper w-full">
                <img src="/hero.png" alt="hero-thumb" className="w-100" />
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
