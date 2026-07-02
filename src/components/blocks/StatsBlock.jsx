export default function StatsBlock({ items }) {
  return (
    <dl className="block-stats">
      {items.map(({ value, label }, index) => (
        <div className="block-stats__item" key={index}>
          <dt className="block-stats__value">{value}</dt>
          <dd className="block-stats__label">{label}</dd>
        </div>
      ))}
    </dl>
  )
}
