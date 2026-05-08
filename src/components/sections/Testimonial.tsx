import { FaStar, FaArrowLeft, FaArrowRight } from "react-icons/fa";

const testimonials = [
  { quote: "'' Extraordinary Performance Quick Solutions. Highly recommended''", name: "Jubayer Hasan", role: "Senior Developer CreativeGigs", rating: "5.00" },
  { quote: "Game-Changing ! Simplified processes and improved productivity.", name: "Jubayer Hasan", role: "Senior Developer CreativeGigs", rating: "5.00" },
  { quote: "'' Extraordinary Performance Quick Solutions. Highly recommended''", name: "Jubayer Hasan", role: "Senior Developer CreativeGigs", rating: "5.00" },
  { quote: "Game-Changing ! Simplified processes and improved productivity.", name: "Jubayer Hasan", role: "Senior Developer CreativeGigs", rating: "5.00" },
];

export default function Testimonial() {
  return (
    <section className="testimonial-7 section-padding-top-bottom">
      <div className="container">
        <div className="flex flex-wrap justify-center">
          <div className="w-auto mx-auto">
            <div className="section-header v2 text-center">
              <span className="section-highlight">Our Testimonials</span>
              <h2 className="section-title orvio_title_anim">WHAT OUR CLIENTS SAY</h2>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap row-padding-top">
          <div className="w-full">
            <div className="swiper testimonial-7__slider">
              <div className="swiper-wrapper">
                {testimonials.map((t, i) => (
                  <div key={i} className="swiper-slide">
                    <div className="testimonial-7__item">
                      <div className="ratings">
                        <div className="stars">
                          <ul>
                            {[...Array(5)].map((_, j) => (
                              <li key={j}><FaStar /></li>
                            ))}
                          </ul>
                        </div>
                        <span className="rating">{t.rating}</span>
                      </div>
                      <h2 className="quote">{t.quote}</h2>
                      <div className="author">
                        <h5 className="author-name">{t.name}</h5>
                        <div className="author-designation">{t.role}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="testimonial-7__navigation row-padding-top">
              <div className="btn-prev"><FaArrowLeft /></div>
              <div className="btn-next"><FaArrowRight /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
