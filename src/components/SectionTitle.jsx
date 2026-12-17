export default function SectionTitle({ number, label, title }) {
  return (
    <header className="section-title">
      <span className="section-number">{number}</span>
      <div>
        <p className="section-label">{label}</p>
        <h2>{title}</h2>
      </div>
    </header>
  )
}
