'use client';

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="header-7 section"
      style={
        scrolled
          ? {
            background: "rgba(10, 10, 10, 0.75)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
            transition: "background 0.35s, backdrop-filter 0.35s, border-color 0.35s",
          }
          : {
            background: "transparent",
            backdropFilter: "none",
            WebkitBackdropFilter: "none",
            borderBottom: "1px solid transparent",
            transition: "background 0.35s, backdrop-filter 0.35s, border-color 0.35s",
          }
      }
    >
      <div className="container">
        <div className="header__main md:px-[1rem]">
          <Link className="header__logo" href="/">
            <img src="/logo-b.png" alt="Edufintra" style={{ height: "36px", width: "auto" }} />
          </Link>

          <div className="header__main-menu v6">
            <nav>
              <ul>
                <li className="active">
                  <a href="#">Home</a>

                </li>
                <li><Link href="#">About</Link></li>

                <li><Link href="#">Contact</Link></li>
              </ul>
            </nav>
          </div>

          <div className="menu-btns">
            <Link className="orvio-btn14 v4" href="#">
              <span className="text">Get Started</span>
            </Link>
            <button
              className="hamburger-menu"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasRight"
              aria-controls="offcanvasRight"
              aria-label="Open menu"
            >
              <span className="hamburger-bar"></span>
              <span className="hamburger-bar"></span>
              <span className="hamburger-bar"></span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
