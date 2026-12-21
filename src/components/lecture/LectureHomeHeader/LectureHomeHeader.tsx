// Overskriften på forsiden til et fag med forelesninger.
export function LectureHomeHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="fl-home-head">
      <div className="fl-home-eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
    </header>
  );
}
