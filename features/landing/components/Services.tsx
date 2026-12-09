import { services, site } from "../data/content";
import { DomainGlobe } from "./DomainGlobe";
export function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <div className="sectionhead">
          <h2>Technology services across domains</h2>
          <p>Engineering support for the systems your business runs on.</p>
        </div>
        <div className="domains">
          {[services.slice(0, 3), services.slice(3)].map((items, index) => (
            <div key={index} className="domainlist">
              {items.map(([name, desc]) => (
                <div key={name}>
                  <h3>
                    <a href={site + "/services.html"}>{name}</a>
                  </h3>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          ))}
          <DomainGlobe />
        </div>
      </div>
    </section>
  );
}
