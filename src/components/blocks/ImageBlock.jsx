export default function ImageBlock({ src, alt, caption }) {
  return (
    <figure className="block-image">
      <img src={src} alt={alt} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
