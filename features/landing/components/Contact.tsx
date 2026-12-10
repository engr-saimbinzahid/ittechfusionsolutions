import Link from "next/link";
import { email, navigation, site } from "../data/content";
import { Arrow } from "./Arrow";
export function Contact() {
  return (
    <>
      <section id="contact" className="contactbox container">
        <h2>
          Ready to start your project
          <br />
          or join the academy?
        </h2>
        <p>Talk with our engineering and enrollment team.</p>
        <a className="pill white" href={"mailto:" + email}>
          Get in touch <Arrow />
        </a>
      </section>
      <footer>
        <div className="footer-wordmark" aria-hidden="true">
          IT TECHFUSION
        </div>
        <div className="container footgrid">
          <div>
            <b>IT TechFusion Solutions</b>
            <p>Multan, Punjab, Pakistan</p>
          </div>
          <div>
            <h3>Explore</h3>
            {navigation.map(([label, href]) => (
              <Link key={label} href={href}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h3>Resources</h3>
            {[
              ["Courses & workshops", "academy"],
              ["Portfolio", "portfolio"],
              ["Project inquiry", "quote"],
            ].map(([label, path]) => (
              <a
                key={path}
                href={path === "quote" ? site + "/quote.html" : "/" + path}
              >
                {label}
              </a>
            ))}
          </div>
          <div>
            <h3>Contact us</h3>
            <a href={"mailto:" + email}>{email}</a>
            <a href="tel:+923056306376">+92 305 6306376</a>
            <a href="https://wa.me/923056306376">Chat on WhatsApp</a>
          </div>
        </div>
      </footer>
    </>
  );
}
