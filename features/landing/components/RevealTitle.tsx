export function RevealTitle({ children }: { children: string }) {
  return (
    <h1 className="reveal-title" aria-label={children}>
      {children.split(/\s+/).map((word, index) => (
        <span key={index} aria-hidden="true">
          {index > 0 && " "}
          <span className="reveal-title-window">
            <span
              className="reveal-title-word"
              style={{ animationDelay: `${Math.min(index, 7) * 34}ms` }}
            >
              {word}
            </span>
          </span>
        </span>
      ))}
    </h1>
  );
}
