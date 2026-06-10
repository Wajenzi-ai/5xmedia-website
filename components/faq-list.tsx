import type { Faq } from "@/lib/content";

type FaqListProps = {
  faqs: Faq[];
};

export function FaqList({ faqs }: FaqListProps) {
  return (
    <div className="divide-y divide-black/10 rounded-lg border border-line bg-white">
      {faqs.map((faq) => (
        <details key={faq.question} className="group p-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-ink">
            {faq.question}
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-neutral-100 text-lg leading-none text-ink transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-neutral-600">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
