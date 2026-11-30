// Numbered, extruded section title. `title` is an array of lines.
export default function SectionHead({ number, title, note }) {
  return (
    <header className="section-head">
      <div>
        <span className="section-head__no" data-reveal>{number}</span>
        <h2 className="section-head__title extrude extrude--soft" data-reveal>
          {title.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h2>
      </div>
      {note && (
        <p className="section-head__note" data-reveal>{note}</p>
      )}
    </header>
  );
}
