import SectionTitle from './SectionTitle'

export default function Education() {
  return (
    <section id="education" className="education shell">
      <SectionTitle number="04" label="Foundation" title="My Academic Journey." />
      <div className="education-layout">
        <p className="degree-prefix">Academic degree / 01</p>
        <div>
          <h3>Bachelor of Computer Applications <em>(BCA)</em></h3>
          <p>KLE's SSMS BCA College, Athani.</p>
        </div>
      </div>
    </section>
  )
}
