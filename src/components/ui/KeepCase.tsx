import { Fragment } from "react";

/**
 * Keeps mixed-case brand terms as written inside text styled `uppercase`:
 * "as a" (so "CONTENT as a SERVICE" stays exact) and "CaaS".
 * Case-sensitive: only these literal spellings are protected.
 */
export default function KeepCase({ text }: { text: string }) {
  const parts = text.split(/(\bas a\b|\bCaaS\b)/);
  return (
    <>
      {parts.map((part, i) =>
        part === "as a" || part === "CaaS" ? (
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
