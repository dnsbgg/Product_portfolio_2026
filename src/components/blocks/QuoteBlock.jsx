export default function QuoteBlock({ text, attribution }) {
  return (
    <blockquote className="block-quote">
      <p>{text}</p>
      {attribution && <cite>{attribution}</cite>}
    </blockquote>
  )
}
