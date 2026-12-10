"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PRODUCT_MAP, STAGES, isPurchasable, variantLabel } from "@/lib/data";
import { inr } from "@/lib/format";
import ProductThumb from "../ProductThumb";
import { Close } from "../Icons";
import { storage, useStore } from "./StoreProvider";

/* ---------------------------------------------------------------- Quiz */
function Quiz() {
  const { openModal } = useStore();
  const p = PRODUCT_MAP["nabhi-oil"];
  if (!p) return null;
  return (
    <div className="quiz">
      <p className="eyebrow">— Your Kira ritual —</p>
      <h3>Start with <em style={{ color: "var(--taupe)" }}>Nabhi Kund Oil</em></h3>
      <p style={{ color: "var(--muted)", marginBottom: 20 }}>{p.sub}. {p.benefits[0]}.</p>
      <div className="quiz__result">
        <div className="card">
          <Link className="card__media" href={`/products/${p.id}`} onClick={() => openModal(null)}><ProductThumb p={p} sizes="280px" /></Link>
          <div className="card__body">
            <span className="card__name">{p.name}</span>
            <span className="card__sub">{p.sub}</span>
            <span className="price">{p.variants[0].price > 0 ? inr(p.variants[0].price) : "View packs"}</span>
          </div>
        </div>
      </div>
      <Link className="btn" href={`/products/${p.id}`} onClick={() => openModal(null)}>View Nabhi Kund Oil</Link>
    </div>
  );
}

/* ---------------------------------------------------------------- Quick view */
function QuickView({ id }: { id: string }) {
  const { add, openModal } = useStore();
  const [sel, setSel] = useState(0);
  const p = PRODUCT_MAP[id]; if (!p) return null;
  const v = p.variants[sel];
  const canBuy = isPurchasable(v);
  return (
    <div className="qv">
      <div className="qv__media"><ProductThumb p={p} sizes="420px" /></div>
      <div className="qv__info">
        <span className="card__stage">{STAGES[p.stage].name}</span>
        <h3>{p.name}</h3>
        <p style={{ color: "var(--muted)" }}>{p.sub}</p>
        <div style={{ display: "flex", gap: 10, alignItems: "baseline", margin: "18px 0" }}>
          <b style={{ fontFamily: "var(--serif)", fontSize: 30, fontWeight: 500 }}>{v.price > 0 ? inr(v.price) : "Price soon"}</b>
          <span style={{ color: "var(--muted)", fontSize: 13 }}>{variantLabel(v)}{v.sku ? ` · ${v.sku}` : ""}{v.price > 0 ? " · MRP incl. of all taxes" : ""}</span>
        </div>
        <ul style={{ paddingLeft: 18, color: "var(--muted)", fontSize: 14, margin: "0 0 24px" }}>{p.benefits.slice(0, 3).map((b) => <li key={b}>{b}</li>)}</ul>
        {p.variants.length > 1 && (
          <div className="sizes sizes--packs" style={{ marginBottom: 16 }}>
            {p.variants.map((x, i) => (
              <button key={x.sku ?? x.size} className={`size${i === sel ? " on" : ""}`} onClick={() => setSel(i)} disabled={x.stock === 0}>
                {x.name ?? x.size}<small>{x.price > 0 ? inr(x.price) : x.size}</small>
              </button>
            ))}
          </div>
        )}
        {canBuy
          ? <button className="btn btn--block" onClick={() => add(id, sel)}>Add to bag</button>
          : <Link className="btn btn--block" href={`/products/${p.id}`} onClick={() => openModal(null)}>View full details</Link>}
        <Link className="link-u" href={`/products/${p.id}`} onClick={() => openModal(null)}>View full details</Link>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Welcome offer */
function Welcome() {
  const { applyCoupon, openModal } = useStore();
  const [done, setDone] = useState(false);
  return (
    <div className="pop">
      <div className="pop__media" />
      <div className="pop__copy">
        <p className="eyebrow">— Welcome to Kira —</p>
        <h3 className="h-md">Join <b>the Kira Circle</b></h3>
        <p style={{ color: "var(--muted)" }}>Receive our Ritual Guide — gentle Ayurvedic practices for every chapter — and complimentary shipping on your first order.</p>
        {done ? (
          <><div className="code-box">WELCOME</div><p style={{ fontSize: 13, color: "var(--muted)", marginTop: 10, textAlign: "center" }}>Complimentary shipping is applied to your bag. Your guide is on its way.</p></>
        ) : (
          // TODO: POST the email to your ESP (Klaviyo / Mailchimp) here
          <form onSubmit={(e) => { e.preventDefault(); setDone(true); applyCoupon("WELCOME"); }}>
            <input type="email" required placeholder="Your email address" aria-label="Email" />
            <button className="btn">Send me the guide</button>
          </form>
        )}
        <button className="no" onClick={() => openModal(null)}>{done ? "Continue shopping" : "No thanks"}</button>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Modal root */
export function ModalRoot() {
  const { modal, openModal } = useStore();
  return (
    <div className={`modal${modal ? " on" : ""}`} aria-hidden={!modal} role="dialog" aria-modal="true" onClick={(e) => { if (e.target === e.currentTarget) openModal(null); }}>
      <div className="modal__panel">
        {modal && <button className="icon-btn modal__close" aria-label="Close" onClick={() => openModal(null)}><Close /></button>}
        {modal?.kind === "quiz" && <Quiz />}
        {modal?.kind === "quickview" && <QuickView key={modal.id} id={modal.id} />}
        {modal?.kind === "welcome" && <Welcome />}
      </div>
    </div>
  );
}

/** Opens the welcome offer once, 14s into the first visit (never on checkout). */
export function WelcomeTrigger() {
  const { openModal, modal, drawer } = useStore();
  const pathname = usePathname();
  const busy = useRef(false);
  useEffect(() => { busy.current = !!modal || !!drawer || pathname.startsWith("/checkout"); }, [modal, drawer, pathname]);
  useEffect(() => {
    if (storage.get("popSeen", false)) return;
    const t = setTimeout(() => {
      if (busy.current) return;
      storage.set("popSeen", true);
      openModal({ kind: "welcome" });
    }, 14000);
    return () => clearTimeout(t);
  }, [openModal]);
  return null;
}

export function Toast() {
  const { toast } = useStore();
  return (
    <div className={`toast${toast ? " on" : ""}`} role="status" aria-live="polite">
      {toast && <><span>{toast.msg}</span>{toast.action && <button onClick={toast.action.fn}>{toast.action.label}</button>}</>}
    </div>
  );
}

/** Fades in `.rv` elements as they scroll into view; re-runs on navigation. */
export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    // Content is visible by default (no-JS, crawlers, link previews). The fade-in
    // only activates once JS runs; anything already on screen is marked visible
    // first so nothing flickers.
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    const scan = () => document.querySelectorAll<HTMLElement>(".rv:not(.in)").forEach((el, i) => {
      if (el.getBoundingClientRect().top < innerHeight) { el.classList.add("in"); return; }
      el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el);
    });
    scan();
    document.documentElement.classList.add("reveal-ready");
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);
  return null;
}
