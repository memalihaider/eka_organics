import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { PRODUCT_MAP, catalogProducts, whatsappUrl, type Product } from "@/lib/data";
import { inr } from "@/lib/format";
import ProductCard from "@/components/ProductCard";
import { FaqList, TrustBar } from "@/components/Sections";
import { Arrow } from "@/components/Icons";

const RITUAL = [
  ["Apply", "Place a few drops on the navel."],
  ["Massage", "Gently massage about 0.5 inch around the navel."],
  ["Evening", "Best as a quiet women's night ritual."],
  ["External use", "For topical use only — never ingest."],
];

function priceLabel(p: Product) {
  return p.variants[0].price > 0 ? inr(p.variants[0].price) : "Price soon";
}

function ProductFeature({
  p,
  eyebrow,
  title,
  badge,
  reverse,
  tone,
}: {
  p: Product;
  eyebrow: string;
  title: ReactNode;
  badge: string;
  reverse?: boolean;
  tone: string;
}) {
  const img = p.images![0];
  return (
    <section className="section" style={{ paddingTop: reverse ? undefined : 0 }}>
      <div className={`container feature${reverse ? " feature--reverse" : ""}`}>
        <div className="feature__media rv feature__media--photo" style={{ background: tone }}>
          <Image
            src={img.src}
            alt={img.alt}
            width={1024}
            height={1024}
            sizes="(max-width: 900px) 100vw, 520px"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
          <div className="feature__badge">{badge.split(" ").map((w, i) => <span key={i}>{w}{i < badge.split(" ").length - 1 ? <br /> : null}</span>)}</div>
        </div>
        <div className="feature__copy rv">
          <p className="eyebrow">— {eyebrow} —</p>
          <h2 className="h-lg">{title}</h2>
          <p className="lead">{p.sub}. {p.benefits[0]}.</p>
          <div className="highlights">
            {(p.highlights ?? p.features!.slice(0, 4).map((f) => ({ title: f.split(" ").slice(0, 2).join(" "), text: f }))).slice(0, 4).map((h) => (
              <div key={h.title}><b>{h.title}</b><p>{h.text}</p></div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link className="btn" href={`/products/${p.id}`}>View {p.name}</Link>
            <Link className="btn btn--ghost" href={`/products/${p.id}`}>Full details</Link>
          </div>
          <p className="note-honest">Personal-care oil for external use — not a medicine.</p>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const nabhi = PRODUCT_MAP["nabhi-oil"];
  const daily = PRODUCT_MAP["daily-ritual-body-oil"];
  const postpartum = PRODUCT_MAP["postpartum-belly-oil"];
  const products = catalogProducts();

  return (
    <>
      <section className="hero">
        <div className="hero__grid">
          <div className="hero__copy">
            <p className="eyebrow">— Kira Organics · three botanical oils —</p>
            <h1 className="h-xl">Rituals for night, <em>daily glow &amp; new mothers.</em></h1>
            <p className="lead">
              Nabhi Kund Oil for evenings, Daily Ritual Body Oil for skin nourishment and glow, and Postpartum Belly Oil for new mothers — 100% natural oils in amber glass.
            </p>
            <div className="hero__ctas">
              <Link className="btn btn--light" href="/shop">Shop all oils</Link>
              <Link className="btn btn--outline-light" href="/products/nabhi-oil">Nabhi Kund Oil</Link>
            </div>
            <div className="hero__proof">
              <div><b>50–100 ml</b>Amber glass droppers</div>
              <div><b>3 rituals</b>Night · Daily · Postpartum</div>
              <div><b>Natural</b>Botanical oil blends</div>
            </div>
          </div>
          <div className="hero__visual">
            <div className="art art--photo" style={{ inset: "4% 4% 8% 4%" }}>
              <Image
                src={nabhi.images![0].src}
                alt={nabhi.images![0].alt}
                width={1024}
                height={682}
                priority
                sizes="(max-width: 900px) 90vw, 520px"
              />
            </div>
            <Link className="float-card float-card--a" href="/products/nabhi-oil">
              <div><b>Nabhi Kund Oil</b>Women&apos;s Night Ritual · {priceLabel(nabhi)}</div><Arrow />
            </Link>
          </div>
        </div>
      </section>
      <TrustBar />

      <ProductFeature
        p={nabhi}
        eyebrow="Signature · Nabhi Kund Oil"
        title={<>Women&apos;s night ritual, <em>botanical navel care</em></>}
        badge="Night ritual"
        tone="#EDE0D0"
      />

      <section className="section" style={{ background: "var(--ivory)", paddingTop: 0, paddingBottom: 0 }}>
        <div className="container" style={{ paddingTop: 72, paddingBottom: 72 }}>
          <div className="sec-head rv"><div><p className="eyebrow">— How to use Nabhi Kund Oil —</p><h2 className="h-lg">Four simple <em>steps</em></h2></div></div>
          <div className="steps-ritual rv">{RITUAL.map(([t, d]) => <div key={t}><h4>{t}</h4><p>{d}</p></div>)}</div>
        </div>
      </section>

      <ProductFeature
        p={daily}
        eyebrow="Daily · Body Oil"
        title={<>Skin nourishment <em>&amp; glow</em></>}
        badge="Daily glow"
        reverse
        tone="#E8EFE6"
      />

      <ProductFeature
        p={postpartum}
        eyebrow="Postpartum · Belly Oil"
        title={<>Nourishing care for <em>new mothers</em></>}
        badge="Restore tone nourish"
        tone="#F3E6EC"
      />

      <section className="section"><div className="container">
        <div className="sec-head rv">
          <div><p className="eyebrow">— Shop —</p><h2 className="h-lg">Our three <em>oils</em></h2></div>
          <Link className="link-u" href="/shop">Shop all</Link>
        </div>
        <div className="grid grid--3">
          {products.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </div></section>

      <section className="section"><div className="container faq-wrap">
        <div className="rv">
          <p className="eyebrow">— About our oils —</p>
          <h2 className="h-lg" style={{ marginTop: 12 }}>Gentle <em>guidance</em></h2>
          <p className="lead" style={{ marginTop: 16 }}>Questions about Nabhi Kund Oil or our other rituals? Our care team replies on WhatsApp, 10am–7pm IST.</p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 26 }}>
            <a className="btn btn--ghost" href={whatsappUrl()} target="_blank" rel="noopener">Ask on WhatsApp</a>
            <Link className="link-u" href="/faq" style={{ alignSelf: "center" }}>All FAQs</Link>
          </div>
        </div>
        <div className="acc rv"><FaqList items={nabhi.faq!} /></div>
      </div></section>
    </>
  );
}
