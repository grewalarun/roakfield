import { marqueeWords } from "@/content/site";
import Marquee from "@/components/ui/Marquee";
import KeepCase from "@/components/ui/KeepCase";

function Row({ outline = false }: { outline?: boolean }) {
  return (
    <>
      {marqueeWords.map((w) => (
        <span key={w} className="flex items-center">
          <span
            className={`display px-6 text-[14vw] md:px-10 md:text-[8vw] ${
              outline ? "text-transparent [-webkit-text-stroke:1.5px_var(--color-paper)]" : "text-paper"
            }`}
          >
            <KeepCase text={w} />
          </span>
          <span className="text-[6vw] text-brand md:text-[3vw]">✦</span>
        </span>
      ))}
    </>
  );
}

export default function KeywordMarquee() {
  return (
    <section aria-label="What we do" className="relative z-10 overflow-hidden border-y border-line bg-ink py-8 md:py-12">
      <Marquee speed={45}>
        <Row />
      </Marquee>
      <Marquee speed={55} reverse className="mt-2 opacity-60">
        <Row outline />
      </Marquee>
    </section>
  );
}
