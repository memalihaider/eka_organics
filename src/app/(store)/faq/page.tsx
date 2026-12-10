import type { Metadata } from "next";
import Link from "next/link";
import { FAQ, catalogProducts, whatsappUrl } from "@/lib/data";
import { FaqList } from "@/components/Sections";

export const metadata: Metadata = { title: "FAQs", description: "Nabhi Kund Oil, Daily Ritual Body Oil, Postpartum Belly Oil, delivery and returns — your questions about Kira Organics, answered." };

export default function Faq() {
  const products = catalogProducts().filter((p) => p.faq?.length);
  const productFaqs = products.flatMap((p) => p.faq ?? []);
  const groups: [string, [string, string][]][] = [
    ...products.map((p): [string, [string, string][]] => [p.name, p.faq!]),
    ["Orders, ingredients & care", FAQ],
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [...productFaqs, ...FAQ].map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <section className="page-hero"><div className="container">
        <div className="crumbs"><Link href="/">Home</Link> / FAQs</div>
        <p className="eyebrow">— We&apos;re here to help —</p>
        <h1 className="h-lg">Frequently <em>asked</em></h1>
      </div></section>
      <section className="section"><div className="container" style={{ maxWidth: 860 }}>
        {groups.map(([title, items]) => (
          <div className="faq-group" key={title}><h2>{title}</h2><div className="acc"><FaqList items={items} /></div></div>
        ))}
        <div className="center" style={{ marginTop: 48 }}><a className="btn" href={whatsappUrl()} target="_blank" rel="noopener">Chat with our care team</a></div>
      </div></section>
    </>
  );
}
