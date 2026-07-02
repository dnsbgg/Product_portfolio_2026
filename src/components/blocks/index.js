import HeadingBlock from './HeadingBlock'
import ParagraphBlock from './ParagraphBlock'
import ListBlock from './ListBlock'
import ImageBlock from './ImageBlock'
import QuoteBlock from './QuoteBlock'
import StatsBlock from './StatsBlock'

// Maps a section's `type` (from src/data/caseStudies.js) to the component
// that renders it. Add an entry here if you introduce a new block type.
export const blockComponents = {
  heading: HeadingBlock,
  paragraph: ParagraphBlock,
  list: ListBlock,
  image: ImageBlock,
  quote: QuoteBlock,
  stats: StatsBlock,
}
