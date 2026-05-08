"use client";
import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (


    <div className=" relative px-[.5rem] w-screen h-full">

      <footer className="footer-seven section section-padding-top">
        <div className="footer-seven__top row-padding-bottom">
          <div className="container">
            <div className="flex flex-wrap gap-8 justify-between">
              <div className="w-full md:w-[calc(50%-16px)] lg:w-auto">
                <div className="footer-newsletter">
                  <h2 className="newsletter-title split-text effect-blur-fade">
                    RAISE SMART. GROW<br className="hidden md:block" />
                    FAST. LET&apos;S START TODAY!
                  </h2>
                  <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="input-group">
                      <input
                        type="email"
                        name="newsletter-email"
                        id="newsletter-email"
                        placeholder="enter your email...."
                      />
                      <button type="submit" className="orvio-btn11 v2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 17 17" fill="none">
                          <path fillRule="evenodd" clipRule="evenodd" d="M14.5203 9.15332L2.78082 9.15332L2.78082 8.14707L14.5203 8.14707L14.5203 9.15332Z" fill="currentColor" />
                          <path fillRule="evenodd" clipRule="evenodd" d="M14.0171 8.147C11.6507 8.14699 9.71697 10.228 9.71697 12.4471L9.71697 12.9502L10.7232 12.9502L10.7232 12.4471C10.7232 10.7622 12.2277 9.15324 14.0171 9.15324L14.5203 9.15324L14.5203 8.147L14.0171 8.147Z" fill="currentColor" />
                          <path fillRule="evenodd" clipRule="evenodd" d="M14.0171 9.15332C11.6507 9.15332 9.71697 7.07233 9.71697 4.85328L9.71697 4.35015L10.7232 4.35015L10.7232 4.85328C10.7232 6.53808 12.2277 8.14707 14.0171 8.14707L14.5203 8.14707L14.5203 9.15332L14.0171 9.15332Z" fill="currentColor" />
                        </svg>
                      </button>
                    </div>
                    <div className="newsletter-check">
                      <input type="checkbox" name="newsletter-accept" id="newsletter-accept" />
                      <label htmlFor="newsletter-accept">stay tuned and subscribe to our newsletter</label>
                    </div>
                  </form>
                </div>
              </div>
              <div className="w-full md:w-[calc(50%-16px)] xl:w-[41%]">
                <div className="footer-links-group">
                  <div className="footer-link-7">
                    <h6 className="link-title">Main Home</h6>
                    <ul>
                      <li><Link href="/">Home</Link></li>
                      <li><Link href="#">About Us</Link></li>
                      <li><Link href="#">Portfolio</Link></li>
                      <li><Link href="#">Blogs</Link></li>
                      <li><Link href="#">Shop</Link></li>
                      <li><Link href="#">Contact Us</Link></li>
                    </ul>
                  </div>
                  <div className="footer-infos">
                    <div className="footer-link-7">
                      <h6 className="link-title">Location</h6>
                      <ul>
                        <li><a href="#">Malappuram </a></li>
                      </ul>
                    </div>
                    <div className="footer-link-7">
                      <h6 className="link-title">Contact us</h6>
                      <ul>
                        <li><a href="mailto:infoorvio@gmail.com">edufintra@gmail.com</a></li>
                        <li><a href="tel:+9990002343">(999) 000 2343</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-seven__bottom">
          <div className="container">
            <div className="flex flex-wrap">
              <div className="w-full lg:w-1/3">
                <div className="footer-copyright-wrapper">
                  <p className="footer-copyright">
                    Copyright © {year}{" "}
                    <a href="">Abshar777</a>
                  </p>
                </div>
              </div>
              <div className="w-full lg:w-2/3 orvio-wrapper">
                <div className="orvio">
                  <img style={{ opacity: "7%", scale: 2, transform: "translateY(7rem) translateX(4rem)" }} src="/logo-w.png" alt="Orvio" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
