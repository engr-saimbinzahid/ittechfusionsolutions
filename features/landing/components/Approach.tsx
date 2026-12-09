import { stages } from "../data/content";
export function Approach() {
  return (
    <section id="approach" className="section container">
      <div className="sectionhead">
        <h2>
          Your project from discovery to <em>delivery</em>
        </h2>
      </div>
      <ol className="stages">
        {stages.map(([name, desc], i) => (
          <li key={name}>
            <div className="tile" aria-hidden="true">
              <span>{i + 1}</span>
            </div>
            <h3>{name}</h3>
            <p>{desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
