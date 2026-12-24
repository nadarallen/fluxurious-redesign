import { Fragment } from "react";

/**
 * Words rise into place one after another, once per page load. Use inside a heading:
 * <h1 className="type-hero"><RiseText text="Start your project" /></h1>
 * `lines` forces line breaks; pass the same words split the way they should sit.
 */
export function RiseText({ text, lines }: { text: string; lines?: string[] }) {
  const rows = (lines ?? [text]).map((row) => row.split(/\s+/).filter(Boolean));
  let order = 0;

  return rows.map((words, row) => (
    <Fragment key={row}>
      {row > 0 && (
        <>
          {" "}
          <br />
        </>
      )}
      {words.map((word, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span className="rise-word">
            <span style={{ animationDelay: `${order++ * 60}ms` }}>{word}</span>
          </span>
        </Fragment>
      ))}
    </Fragment>
  ));
}

export default RiseText;
