import { Fragment, type CSSProperties } from "react"

/** Splits a headline into words that rise in one after another. Put it inside
    an element with data-reveal="words" (scroll) or .hero-words (on load). */
export function Words({ text, start = 0 }: { text: string; start?: number }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <span className="rv-word">
            <span style={{ "--i": i + start } as CSSProperties}>{word}</span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  )
}

/** Inline style for a staggered reveal delay. */
export function delay(ms: number) {
  return { "--d": `${ms}ms` } as CSSProperties
}
