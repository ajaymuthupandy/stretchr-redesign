import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import Header from "@/components/Header";
import HeroScene from "@/components/HeroScene";
import AnimatedHeading from "@/components/AnimatedHeading";
import BenefitsList from "@/components/BenefitsList";
import ProgramExplorer from "@/components/ProgramExplorer";
import StudioTabs from "@/components/StudioTabs";
import TestimonialSlider from "@/components/TestimonialSlider";
import FaqAccordion from "@/components/FaqAccordion";
import { locations, navigation, WHATSAPP_URL } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroScene />

        <section id="about" className="about frame section-pad" aria-labelledby="about-title">
          <div className="shell about-layout">
            <div className="about-copy">
              <AnimatedHeading id="about-title">Lay down, relax, and get stretched.</AnimatedHeading>
              <p>
                A certified Stretchr guides your body through deep, personalised stretches. You simply relax while we improve your mobility and release tension.
              </p>
              <div className="price-grid">
                <div className="price-card">
                  <span>Studio</span>
                  <strong>IDR 310.000</strong>
                  <small>60 minutes</small>
                </div>
                <div className="price-card">
                  <span>Home service</span>
                  <strong>IDR 370.000</strong>
                  <small>60 minutes</small>
                </div>
              </div>
              <a className="text-link" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                Feel the difference <ArrowUpRight size={19} />
              </a>
            </div>
            <div className="about-image">
              <Image
                src="/images/stretch-session.webp"
                alt="Outdoor assisted stretching session in Bali"
                fill
                sizes="(max-width: 800px) 300vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section id="programs" className="programs frame section-pad" aria-labelledby="programs-title">
          <div className="shell programs-shell">
            <div className="section-heading split-heading">
              <AnimatedHeading id="programs-title">Find your stretch.</AnimatedHeading>
              <p>Three 60-minute programs. Each one adapted to your body and preferred intensity.</p>
            </div>
            <ProgramExplorer />
          </div>
        </section>

        <section id="benefits" className="benefits frame section-pad" aria-labelledby="benefits-title">
          <div className="shell benefits-layout">
            <div className="benefits-image">
              <Image
                src="/images/benefits.webp"
                alt="A Stretchr therapist releasing upper-body tension"
                fill
                sizes="(max-width: 800px) 100vw, 36vw"
                className="object-cover"
              />
            </div>
            <div className="benefits-content">
              <AnimatedHeading id="benefits-title">Move better.<br />Feel lighter.</AnimatedHeading>
              <p>Regular assisted stretching supports both body and mind.</p>
              <BenefitsList />
            </div>
          </div>
        </section>

        <section id="studio" className="studio frame section-pad" aria-labelledby="studio-title">
          <div className="shell studio-shell">
            <div className="section-heading studio-heading">
              <AnimatedHeading id="studio-title">A space to switch off.</AnimatedHeading>
              <p>Visit us in Umalas or Ubud. Comfortable clothes are all you need.</p>
            </div>
            <StudioTabs />
          </div>
        </section>

        <section id="locations" className="locations frame section-pad" aria-labelledby="locations-title">
          <div className="shell locations-shell">
            <div className="section-heading split-heading">
              <AnimatedHeading id="locations-title">We come to you.</AnimatedHeading>
              <p>Home service across Bali, everyday from 8am–6pm. Advance booking recommended.</p>
            </div>
            <div className="location-grid">
              {locations.map((location) => (
                <article className="location-card" key={location.name}>
                  <div className="location-image">
                    <Image
                      src={location.image}
                      alt={`Stretchr service in ${location.name}`}
                      fill
                      sizes="(max-width: 800px) 300vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="location-info">
                    <h3>{location.name}</h3>
                    <p>{location.type}</p>
                    <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" aria-label={`Book ${location.name}`}>
                      Book now <ArrowUpRight size={18} />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="reviews frame section-pad" aria-labelledby="reviews-title">
          <div className="shell reviews-layout">
            <div className="reviews-copy">
              <AnimatedHeading id="reviews-title">The feeling speaks for itself.</AnimatedHeading>
              <p>Real words from people who made stretching part of their routine.</p>
            </div>
            <TestimonialSlider />
          </div>
        </section>

        <section id="join" className="join frame" aria-labelledby="join-title">
          <div className="join-image">
            <Image
              src="/images/join-team.webp"
              alt="The Stretchr team in Bali"
              fill
              sizes="(max-width: 800px) 300vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="join-content section-pad">
            <AnimatedHeading id="join-title">Grow with Stretchr.</AnimatedHeading>
            <div className="join-option">
              <h3>Become a Stretchr</h3>
              <p>Join the Stretchr Academy and build a career in premium wellness.</p>
              <a className="text-link light-link" href="https://em6nir28jkp.typeform.com/JoinStretchr" target="_blank" rel="noreferrer">
                Apply to join <ArrowUpRight size={19} />
              </a>
            </div>
            <div className="join-option">
              <h3>Partner with us</h3>
              <p>Bring assisted stretching to your hotel, gym, office or wellness brand.</p>
              <a className="text-link light-link" href="mailto:enquiries@stretchr.com?subject=Partnership%20with%20Stretchr">
                Start a conversation <ArrowUpRight size={19} />
              </a>
            </div>
          </div>
        </section>

        <section id="faq" className="faq frame section-pad" aria-labelledby="faq-title">
          <div className="shell faq-layout">
            <div className="faq-intro">
              <AnimatedHeading id="faq-title">Good to know.</AnimatedHeading>
              <div className="faq-image">
                <Image
                  src="/images/faq.webp"
                  alt="Three smiling Stretchr therapists"
                  fill
                  sizes="(max-width: 800px) 300vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <FaqAccordion />
          </div>
        </section>

        <section id="contact" className="contact section-pad" aria-labelledby="contact-title">
          <div className="shell contact-layout">
            <div className="contact-copy">
              <AnimatedHeading id="contact-title">Ready to feel the difference?</AnimatedHeading>
              <div className="contact-actions">
                <p>Your first stretch is one message away.</p>
                <a className="button button-dark" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  Book with WhatsApp <ArrowUpRight size={19} />
                </a>
                <a className="contact-email" href="mailto:enquiries@stretchr.com">
                  enquiries@stretchr.com
                </a>
              </div>
            </div>
            <div className="contact-image">
              <Image
                src="/images/home-service.webp"
                alt="Personalised Stretchr home service session"
                fill
                sizes="(max-width: 800px) 300vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-main">
          <a href="#home" className="footer-brand" aria-label="Back to top">
            <Image src="/images/stretchr-logo.svg" alt="Stretchr" width={379} height={72} />
          </a>
          <nav className="footer-nav" aria-label="Footer navigation">
            {navigation.slice(0, 5).map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </nav>
          <div className="footer-social">
            <a href="mailto:enquiries@stretchr.com" aria-label="Email Stretchr"><Mail size={21} /></a>
            <a href="https://instagram.com/stretchr__" target="_blank" rel="noreferrer" aria-label="Stretchr on Instagram">
              <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© 2026 Stretchr. Assisted stretching in Bali.</span>
          <a href="#join">Join our team</a>
          <a href="#faq">Questions</a>
        </div>
      </footer>
    </>
  );
}
