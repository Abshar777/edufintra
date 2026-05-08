import Link from "next/link";
import { IoClose } from "react-icons/io5";
import { FaFacebookF, FaYoutube, FaLinkedinIn, FaTwitter } from "react-icons/fa";

export default function OffcanvasSidebar() {
  return (
    <div className="offcanvas offcanvas-end v2" tabIndex={-1} id="offcanvasRight">
      <div className="offcanvas-header">
        <h5 className="offcanvas-title">
          <Link className="header__logo" href="/">
            <img src="/logo-b.png" alt="Edufintra" style={{ height: "36px", width: "auto" }} />
          </Link>
        </h5>
        <button
          type="button"
          className="hamburger-menu-close v2"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        >
          <IoClose />
        </button>
      </div>
      <div className="offcanvas-menu">
        <nav>
          <ul className="orvio__nav-list">
            <li className="orvio__nav-item">
              <a href="#" className="orvio__nav-link">
                Home
              </a>

            </li>
            <li className="orvio__nav-item">
              <Link className="orvio__nav-link" href="#">About</Link>
            </li>
         
            <li className="orvio__nav-item">
              <Link className="orvio__nav-link" href="#">Contact</Link>
            </li>
          </ul>
        </nav>
      </div>
      {/* <div className="offcanvas-body">
        <div className="mobile-menu-social-media">
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaYoutube /></a>
          <a href="#"><FaLinkedinIn /></a>
          <a href="#"><FaTwitter /></a>
        </div>
        <p className="info">
          Orvio is a creative digital agency offering design, branding, and web
          development services tailored for modern businesses.
        </p>
        <div className="orvio__mobile-menu-copyright">
          <p className="orvio__mobile-menu-copyright-text">
            © {new Date().getFullYear()}{" "}
            <a href="https://wprealizer.com/">wprealizer</a>. All Rights Reserved.
          </p>
        </div>
      </div> */}
    </div>
  );
}
