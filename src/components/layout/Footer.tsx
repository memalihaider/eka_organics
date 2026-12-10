import Image from "next/image";
import Link from "next/link";
import { CONFIG, whatsappUrl } from "@/lib/data";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="footer__news">
          <div>
            <p className="eyebrow eyebrow--light">— The Kira Circle —</p>
            <h3>Gentle rituals, delivered to your inbox</h3>
            <p>Product updates, care tips, and complimentary shipping on your first order.</p>
          </div>
          <NewsletterForm />
        </div>
        <div className="footer__grid">
          <div className="footer__brand">
            <Image src="/img/wordmark-light.png" alt="kira organics" width={591} height={387} style={{ height: "auto" }} />
            <p>Three botanical oils for women&apos;s rituals — night, daily, and postpartum care.</p>
          </div>
          <div>
            <h4>Shop</h4>
            <Link href="/products/nabhi-oil">Nabhi Kund Oil</Link>
            <Link href="/products/daily-ritual-body-oil">Daily Ritual Body Oil</Link>
            <Link href="/products/postpartum-belly-oil">Postpartum Belly Oil</Link>
            <Link href="/shop">All products</Link>
          </div>
          <div>
            <h4>Kira</h4>
            <Link href="/story">Our Story</Link>
            <Link href="/faq">FAQs</Link>
          </div>
          <div>
            <h4>Care</h4>
            <Link href="/faq">Shipping &amp; Delivery</Link>
            <Link href="/faq">Returns &amp; Refunds</Link>
            <a href={whatsappUrl()} target="_blank" rel="noopener">WhatsApp Support</a>
            <a href={`mailto:${CONFIG.email}`}>Email Us</a>
          </div>
        </div>
        <div className="footer__base">
          <span>© {new Date().getFullYear()} Kira Organics · Made with care in India</span>
          <span aria-label="Accepted payments">UPI · Cards · NetBanking · Wallets · COD</span>
        </div>
      </footer>
      <a className="wa-float" href={whatsappUrl()} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
        {/* icon rendered via CSS / existing global styles */}
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a13 13 0 0 0-11.3 19.4L3 29l6.8-1.8A13 13 0 1 0 16 3Zm0 23.6c-2 0-4-.6-5.7-1.6l-.4-.2-4 1 1.1-3.9-.3-.4A10.6 10.6 0 1 1 16 26.6Zm5.8-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.9 1 3.9.8a3.4 3.4 0 0 0 2.2-1.6 2.8 2.8 0 0 0 .2-1.6c-.1-.1-.3-.2-.6-.4Z" /></svg>
      </a>
    </>
  );
}
