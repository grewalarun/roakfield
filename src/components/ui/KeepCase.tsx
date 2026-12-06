import { Fragment } from "react";

/**
 * Keeps the lowercase words "as a" lowercase inside text styled `uppercase`,
 * so "CONTENT as a SERVICE" renders exactly as written in all-caps headings.
 * Case-sensitive: only a literal lowercase "as a" is protected.
 */
export default function KeepCase({ text }: { text: string }) {
  const parts = text.split(/(\bas a\b)/);
  return (
    <>
      {parts.map((part, i) =>
        part === "as a" ? (
          <span key={i} className="normal-case">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
