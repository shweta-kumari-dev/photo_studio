import { useState, useEffect } from "react";

// ─── Tailwind config is assumed to include the custom colors from the original.
// ─── If you don't extend Tailwind, the inline style fallbacks are provided.

/* ────────────────────────────────────────────────
   NAVBAR COMPONENT
──────────────────────────────────────────────── */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["Portfolio", "Services", "About", "Contact"];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 50,
        background: scrolled
          ? "rgba(10,9,8,0.85)"
          : "rgba(10,9,8,0.6)",
        backdropFilter: "blur(20px)",
        transition: "background 0.5s",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "1.5rem 3rem",
          maxWidth: "1536px",
          margin: "0 auto",
        }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{
            fontSize: "1.25rem",
            fontFamily: "'Noto Serif', serif",
            fontWeight: 300,
            letterSpacing: "0.2em",
            color: "#fff",
            textDecoration: "none",
          }}
        >
          MAURYA STUDIOS
        </a>

        {/* Desktop Links */}
        <div
          style={{
            display: "flex",
            gap: "3rem",
            alignItems: "center",
          }}
          className="desktop-nav"
        >
          {navLinks.map((link, i) => (
            <a
              key={link}
              href="#"
              style={{
                fontFamily: "'Noto Serif', serif",
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                textDecoration: "none",
                color: i === 0 ? "#f0e0c8" : "#a8a095",
                borderBottom: i === 0 ? "1px solid #f0e0c8" : "none",
                paddingBottom: i === 0 ? "2px" : "0",
                transition: "color 0.3s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#f0e0c8")}
              onMouseLeave={(e) =>
                (e.target.style.color = i === 0 ? "#f0e0c8" : "#a8a095")
              }
            >
              {link}
            </a>
          ))}
          <button
            style={{
              background: "#f0e0c8",
              color: "#221b0b",
              padding: "0.75rem 2rem",
              border: "none",
              borderRadius: "2px",
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'Noto Serif', serif",
              transition: "opacity 0.2s, transform 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.opacity = "0.85")}
            onMouseLeave={(e) => (e.target.style.opacity = "1")}
          >
            Book Now
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#fff",
            display: "none",
            flexDirection: "column",
            gap: "5px",
            padding: "4px",
          }}
          className="mobile-menu-btn"
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: "block",
                width: "24px",
                height: "1px",
                background: "#f0e0c8",
                transition: "transform 0.3s, opacity 0.3s",
                transform:
                  menuOpen && i === 0
                    ? "rotate(45deg) translate(4px, 4px)"
                    : menuOpen && i === 2
                    ? "rotate(-45deg) translate(4px, -4px)"
                    : "none",
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div
          style={{
            background: "rgba(10,9,8,0.97)",
            padding: "2rem 3rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            borderTop: "1px solid rgba(75,70,61,0.3)",
          }}
          className="mobile-menu"
        >
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              style={{
                fontFamily: "'Noto Serif', serif",
                fontSize: "0.9rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                textDecoration: "none",
                color: "#cec5ba",
              }}
            >
              {link}
            </a>
          ))}
          <button
            style={{
              background: "#f0e0c8",
              color: "#221b0b",
              padding: "0.85rem 2rem",
              border: "none",
              borderRadius: "2px",
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'Noto Serif', serif",
              alignSelf: "flex-start",
            }}
          >
            Book Now
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (min-width: 769px) {
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </nav>
  );
}

/* ────────────────────────────────────────────────
   HERO SECTION
──────────────────────────────────────────────── */
export function HeroSection() {
  return (
    <section
      style={{
        position: "relative",
        height: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {/* Background Image */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDY1kijy6RaxfVfuhcUa4-hSverntC04rdqeILYlX0RHgymYS8aXLMmItKZNgchmTrwJn7cXTCj12HUSjbbXAshU0ESc8QK9Pa0YXWtahb1OuY68JkW4cBHNy21Lbj8JUgqowjetL8PnKPuf9UJ-G3p05IUux0CDn8vZiLPeXsU7mlA5vsxp_U4EqSyjul9dSjsZbe5cwGdFGjSPyhlCHbDj1S5vPajgfT5e11NtdmmwsT-Rk67kMKMbE9CBCcjhRxkdj1Y6O838uI2"
          alt="Cinematic couple on coastal cliff"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.6,
          }}
        />
        {/* Radial vignette overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at center, rgba(240,224,200,0.05) 0%, rgba(20,19,18,1) 100%)",
          }}
        />
      </div>

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          padding: "0 1.5rem",
          maxWidth: "56rem",
        }}
      >
        <p
          style={{
            fontFamily: "'Noto Serif', serif",
            fontSize: "0.7rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "#d3c5ad",
            marginBottom: "1.5rem",
            opacity: 0.8,
          }}
        >
          The Nocturnal Gallery
        </p>

        <h1
          style={{
            fontFamily: "'Noto Serif', serif",
            fontWeight: 300,
            color: "#fff",
            letterSpacing: "-0.03em",
            lineHeight: 1,
            marginBottom: "2rem",
            fontSize: "clamp(2.8rem, 8vw, 6rem)",
          }}
        >
          Capturing Your Most Precious Moments
        </h1>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "1.25rem",
            marginTop: "3rem",
          }}
        >
          <button
            style={{
              background: "#f0e0c8",
              color: "#221b0b",
              padding: "1rem 2.5rem",
              border: "none",
              borderRadius: "2px",
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'Noto Serif', serif",
              transition: "background 0.3s",
            }}
            onMouseEnter={(e) => (e.target.style.background = "#fff")}
            onMouseLeave={(e) => (e.target.style.background = "#f0e0c8")}
          >
            Book a Shoot
          </button>
          <button
            style={{
              background: "transparent",
              color: "#979085",
              padding: "1rem 2.5rem",
              border: "1px solid rgba(151,144,133,0.3)",
              borderRadius: "2px",
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'Noto Serif', serif",
              transition: "background 0.3s, color 0.3s",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "#363433";
              e.target.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
              e.target.style.color = "#979085";
            }}
          >
            View Gallery
          </button>
        </div>
      </div>

      {/* Vertical "EST. MMXXIV" label */}
      <div
        style={{
          position: "absolute",
          bottom: "3rem",
          left: "3rem",
        }}
        className="hero-label"
      >
        <p
          style={{
            fontFamily: "'Noto Serif', serif",
            color: "rgba(206,197,186,0.3)",
            fontSize: "0.65rem",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            writingMode: "vertical-lr",
            transform: "rotate(180deg)",
          }}
        >
          EST. MMXXIV
        </p>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-label { display: none; }
        }
      `}</style>
    </section>
  );
}

/* ────────────────────────────────────────────────
   SERVICES SECTION (Bento Grid)
──────────────────────────────────────────────── */
const services = [
  {
    span: "8",  // of 12
    aspect: "16/9",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMmz4zrcKbr15aEOvtccd-SYFoRsVpj3X0T-hP89ptdjyKYgDPLBP3p3hGKX4bowCScZNqCc7vkx9a7OMgwBwPf9lSeQFfp9Q4mdhxSJqY29JVk312iMP1hOENoeozpQPYusboPYTWBc5oOU69ZjsiEHrPJCI8gCl6S8AzDvvQrRjS9wQo0FYu4JzEDQ0JheU5w9gFouMF9K4P6_LmZC0Zv8P-nO9XmtFiHIj0ZDxrBmlwtPsSpAiNQXvK83ScSJwfiFXEndl_6pB7",
    tag: "Candid Narrative",
    title: "Wedding Editorial",
  },
  {
    span: "4",
    aspect: "4/5",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBVwGTRhWHIcuxnn-OuyLSXl0tCrmnTk4V3Wis5AgA98WmZHZ_dPekAM2Yt-F4suiUZdRif_DkzUdlYLE_q88Nn3XX4uvCVWgYBJb5nvLwIbLINaiRHqZum20YSeN2xnUxwJ_0MdcNKX7l_Uf48Hsu-CDMP86xUBtgccYxdQ6Gde7wjwLaXD8NnNUdQgDoMszuJWxrqz6TVEoAX7Abe17xu911cOgmMqFjwX2lJsRN1oeCwPlToRRJzJdmPJG85V6vOzSHuuR0jz5lN",
    tag: "High Contrast",
    title: "Fine Art Portraits",
  },
  {
    span: "4",
    aspect: "4/5",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMheMYW4BNF9NLKsEaLPVl9FY4e-GIPeG6pEnC0-i2CqX9QalgvwZ3aVKuNDHoBowLQVAKzmFTBrvTZg4L-nHZBK-xjMqye0sxjB2eqJExBwAZzS63FtvrzbEReTASVd1yJuGD7ewvDXVvS6aNbhXpXnq-LwTdZ3ES-jBhfUB20b5WJo-ZwhrjFC-eJjwi-jeDTXwzCDdHwI_PMzZbluieKlpXV8AU1hp_aUEKCWDwbtQO0-oPYri3zZX6x55Pysn35p3VAxA1j0U0",
    tag: "Spatial Harmony",
    title: "Architecture",
  },
  {
    span: "8",
    aspect: "16/9",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmVfWDAlA0I3PmLIj4R_xLSxBSaZcNPOEbutnWE8BQJuNM54GZS8Iu72eU8mgbBFQpN7Y0dJ8QNN14cuSt9yreWjJ0QpE4Xxk4dYVXluFn4CC0FEt67wu9kYzPn4VFDqBpQsIyAXWNhz9y4RgEL-h4IYcwcU3uMIjGMpEDqRW37kMsVxlx2rbSEIwo6UTcAtjISOcAKLAp-a2uNhhRY45W4Po0uV5oZZuZeQtMjNYaza_ZRqcG5ibnfsl_16CPkLyfqtlDcem1TQa9",
    tag: "Commercial Vision",
    title: "Lifestyle & Travel",
  },
];

function BentoCard({ img, tag, title, aspect }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#201f1e",
        aspectRatio: aspect,
        borderRadius: "2px",
        cursor: "pointer",
      }}
    >
      <img
        src={img}
        alt={title}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          opacity: 0.5,
          transition: "transform 0.7s ease",
          transform: hovered ? "scale(1.05)" : "scale(1)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(20,19,18,0.9) 0%, transparent 60%)",
        }}
      />
      <div style={{ position: "absolute", bottom: "2.5rem", left: "2.5rem" }}>
        <span
          style={{
            display: "block",
            fontFamily: "'Noto Serif', serif",
            color: "#d3c5ad",
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginBottom: "0.4rem",
          }}
        >
          {tag}
        </span>
        <h3
          style={{
            fontFamily: "'Noto Serif', serif",
            fontWeight: 300,
            color: "#fff",
            fontSize: "clamp(1.4rem, 2.5vw, 1.9rem)",
            margin: 0,
          }}
        >
          {title}
        </h3>
      </div>
    </div>
  );
}

export function ServicesSection() {
  return (
    <section
      style={{
        padding: "8rem 3rem",
        maxWidth: "1536px",
        margin: "0 auto",
      }}
    >
      {/* Heading */}
      <div style={{ marginBottom: "4rem" }}>
        <h2
          style={{
            fontFamily: "'Noto Serif', serif",
            fontWeight: 300,
            color: "#fff",
            fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
            letterSpacing: "-0.02em",
            marginBottom: "1rem",
          }}
        >
          Curated Services
        </h2>
        <div
          style={{ height: "1px", width: "6rem", background: "#d3c5ad" }}
        />
      </div>

      {/* Bento Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(12, 1fr)",
          gap: "1.5rem",
        }}
        className="bento-grid"
      >
        {services.map((s, i) => (
          <div
            key={i}
            style={{ gridColumn: `span ${s.span}` }}
            className={`bento-item bento-span-${s.span}`}
          >
            <BentoCard {...s} />
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .bento-grid {
            grid-template-columns: 1fr !important;
          }
          .bento-item {
            grid-column: span 1 !important;
          }
        }
        @media (min-width: 901px) and (max-width: 1100px) {
          .bento-span-8 { grid-column: span 7 !important; }
          .bento-span-4 { grid-column: span 5 !important; }
        }
      `}</style>
    </section>
  );
}

/* ────────────────────────────────────────────────
   PORTFOLIO MASONRY SECTION
──────────────────────────────────────────────── */
const portfolioImages = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-eZusQ2cCXLLZSGtxbVnlP-U7UA6BphbFFhQgzOM8g1BC8wX2zbVXShpo4O5ZFRl35YMsHIrGwIKjq2CNoEFIjhUyu98LOLxYCfKrmsPqP3fM3Bp8gIagyUKD3RacTZxJptMT-j0isHltRcKK7C5_2VJV_Q_TKVuQc6Rt1nCQSYQHHBrqfnasJ75jPxgM3nvqA6Afz-cnKMXejCXt3g6TGj-em0RoL3KqEWssQX8QiuLRBY-q3qojrsc2gMaPtNL4RIAVk4nKBBVD",
    alt: "Street lamp in rainy alley",
    offset: false,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDQjQdBN3aPeXn39d_UIXwtaBSmQ0dHFk7qkzE-qdrt3v3DF57wu7YD2v97zFwG3WZI4A1mhUAI3higN4zYAyDFuR0-cqjya7terZMaE4a0ayFFvZQjVSESc45ciLkhpNdgBoMsT3uoeaBefYbWYnjD0a9IfQoKXJJ303y-hQLpzUax1kWxxrMUtOeweocyJlpJY_XPkAYOn037IxFgZJeRWsD4wAUJH-OP4rUTCg27HOvy3SR5MAcxrWOnULY1-pCu1Whx6ukEQLyG",
    alt: "Jazz musician in spotlight",
    offset: true,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCk3X928HNZ8N6liPlP1jMabQlqG3bduD3MydgsqKklsfM13Liqb1ck8m-vrq6c6EKIAL5U4G4k-IMHW4dZ45Mtf4HipqzvTu1_GquKpKyCHpCVhlBgJxqM57V1DZg15rFFgHQGyvPkBV2sAONTR8vipkordzHAo17c3dtmvg5BiMZK5UxMXdE_wc7NFkttfJRS1fdS7WvsiSkzwp0uFJFw9LV3XR9QY4-sZMaBh3EIfrNFA_fMavTzAvy5fE2drb4JukIchK5ARYin",
    alt: "Wooden chair in morning sunlight",
    offset: false,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCm_kKGpfL0rjvKSvhLPZrOcRaoSkoVjSKcq5gr2jgJN8pvMogG8ucpdspCkbLzP0YbabD0pyV95GUuqNKU64GYabs5kA2cLa_Se-C7eHvDtQZnd-uauhQsLCoQ91UQy7TEGUxM546ShXO9LtTNv524BXJDPW8Cl6kAtMVhR7LSBLZiFJQ7KIIfzjaM0YTCgKSWk6fGn6RnBpQ9d00ZvotbCqS1-IvVw561CZ34R1UonYU_jVt6e6hutApSkCD8SHu9BN1kJz34OQT9",
    alt: "Water droplet on leaf macro",
    offset: false,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8Y4sMyi3GoFDLYDPmQ62jE_iOgoyJrrZneGZ_q7TGcccGkQrCUS--BL2W2vqfjqPCtl0J_YiGuIay1hPpmB_Iox_MgQ2CAVkysmU58H5yyOo9rGAtapZMbsP6h5Ytj2fUYwux-x-rPe3GRQwiFVozBJy1_oI0sfyWy7nzGxAHrOQ59GJecKDrfwoOkAkzCBBYIr2EMDs28N2voAIhARAL_fh7M4HrvLIo_aKuuosAWuxILBO2_-bSdkeMQSX7C4k7t87IQWB1sEe-",
    alt: "Snowy mountain range with hiker",
    offset: true,
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBRtu8npuC-x15bnEzEGqEVcphcqSu5XKoNl6aUj8g47u3gqVgoy67xSSvYOQggGhyc5i5FLsxNQtc1AThZ6sOKVK3_3WcDZ8d5ZHDaaZij8O2vg-ZLNW5nmSrhW__u2DdscmBP20HdT1cuPDr7qGinbJAfAVOM99ehh26z_fmKGtFUibp6UaWyht2vSyvYngc-SjoRDk1gl16DwJPaErs51yxuy733-Rf0D6818BDam9UjMmRKRYBwHnpnxJ281ESKP6YYDLsPomIP",
    alt: "Hands intertwined intimate portrait",
    offset: false,
  },
];

function PortfolioCard({ src, alt, offset }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        overflow: "hidden",
        marginTop: offset ? "-6rem" : "0",
        breakInside: "avoid",
        marginBottom: "2rem",
      }}
      className={offset ? "masonry-offset" : ""}
    >
      <img
        src={src}
        alt={alt}
        style={{
          width: "100%",
          display: "block",
          filter: hovered ? "grayscale(0%)" : "grayscale(100%)",
          transition: "filter 1s ease",
        }}
      />
    </div>
  );
}

export function PortfolioSection() {
  return (
    <section
      style={{
        background: "#1c1b1a",
        padding: "8rem 0",
      }}
    >
      <div
        style={{
          padding: "0 3rem",
          maxWidth: "1536px",
          margin: "0 auto",
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "5rem",
            gap: "2rem",
          }}
        >
          <div style={{ maxWidth: "36rem" }}>
            <p
              style={{
                fontFamily: "'Noto Serif', serif",
                color: "#d3c5ad",
                fontSize: "0.65rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                marginBottom: "1rem",
              }}
            >
              The Portfolio
            </p>
            <h2
              style={{
                fontFamily: "'Noto Serif', serif",
                fontWeight: 300,
                color: "#fff",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                letterSpacing: "-0.02em",
                lineHeight: 1.15,
                margin: 0,
              }}
            >
              Moments Frozen in Eternal Light
            </h2>
          </div>
          <a
            href="#"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "1rem",
              fontFamily: "'Noto Serif', serif",
              color: "#d3c5ad",
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            View Full Archive
            <span
              style={{
                display: "inline-block",
                height: "1px",
                width: "3rem",
                background: "#d3c5ad",
                transition: "width 0.4s",
              }}
            />
          </a>
        </div>

        {/* Masonry Grid */}
        <div
          style={{
            columnCount: 3,
            columnGap: "2rem",
          }}
          className="masonry-grid"
        >
          {portfolioImages.map((img, i) => (
            <PortfolioCard key={i} {...img} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .masonry-grid { column-count: 1 !important; }
          .masonry-offset { margin-top: 0 !important; }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .masonry-grid { column-count: 2 !important; }
        }
      `}</style>
    </section>
  );
}

/* ────────────────────────────────────────────────
   TESTIMONIALS SECTION
──────────────────────────────────────────────── */
export function TestimonialsSection() {
  return (
    <section
      style={{
        padding: "8rem 3rem",
        maxWidth: "1536px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      {/* Quote icon */}
      <span
        style={{
          display: "block",
          fontSize: "3.5rem",
          color: "#d3c5ad",
          marginBottom: "3rem",
          fontFamily: "'Noto Serif', serif",
          lineHeight: 1,
        }}
      >
        ❝
      </span>

      <div style={{ maxWidth: "48rem", margin: "0 auto" }}>
        <p
          style={{
            fontFamily: "'Noto Serif', serif",
            fontWeight: 300,
            fontStyle: "italic",
            color: "#e6e2df",
            fontSize: "clamp(1.25rem, 3vw, 2rem)",
            lineHeight: 1.7,
            marginBottom: "3rem",
          }}
        >
          "The attention to detail and the way they capture light is nothing
          short of alchemy. They don't just take photos; they craft atmosphere."
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "1rem",
          }}
        >
          <div
            style={{
              height: "1px",
              width: "2rem",
              background: "rgba(75,70,61,0.6)",
            }}
          />
          <p
            style={{
              fontFamily: "'Noto Serif', serif",
              color: "#d3c5ad",
              fontSize: "0.65rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              margin: 0,
            }}
          >
            Elena Rostova, Art Curator
          </p>
          <div
            style={{
              height: "1px",
              width: "2rem",
              background: "rgba(75,70,61,0.6)",
            }}
          />
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────
   FOOTER COMPONENT
──────────────────────────────────────────────── */
export function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer
      style={{
        background: "#0a0908",
        width: "100%",
        padding: "5rem 3rem",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "3rem",
          maxWidth: "1536px",
          margin: "0 auto",
          alignItems: "start",
        }}
        className="footer-grid"
      >
        {/* Brand Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          <a
            href="#"
            style={{
              fontFamily: "'Noto Serif', serif",
              fontSize: "1.1rem",
              fontWeight: 300,
              color: "#fff",
              letterSpacing: "0.2em",
              textDecoration: "none",
            }}
          >
            MAURYA STUDIOS
          </a>
          <p
            style={{
              fontFamily: "'Noto Serif', serif",
              color: "#6b7280",
              fontSize: "0.85rem",
              fontWeight: 300,
              lineHeight: 1.7,
              maxWidth: "18rem",
              margin: 0,
              letterSpacing: "normal",
            }}
          >
            A boutique visual atelier dedicated to the art of cinematic
            storytelling and editorial preservation.
          </p>
        </div>

        {/* Links Column */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
          }}
        >
          {[
            ["Instagram", "Vimeo", "Journal"],
            ["Portfolio", "Careers", "Privacy"],
          ].map((group, gi) => (
            <div
              key={gi}
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              {group.map((link) => (
                <a
                  key={link}
                  href="#"
                  style={{
                    fontFamily: "'Noto Serif', serif",
                    color: "#6b7280",
                    fontSize: "0.75rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    transition: "color 0.3s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "#fff")}
                  onMouseLeave={(e) => (e.target.style.color = "#6b7280")}
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Newsletter Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <p
            style={{
              fontFamily: "'Noto Serif', serif",
              color: "#fff",
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              margin: 0,
            }}
          >
            Subscribe to the Journal
          </p>
          <div style={{ position: "relative" }}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="EMAIL ADDRESS"
              style={{
                background: "transparent",
                border: "none",
                borderBottom: "1px solid rgba(75,70,61,0.4)",
                width: "100%",
                padding: "0.75rem 2rem 0.75rem 0",
                fontFamily: "'Noto Serif', serif",
                fontSize: "0.75rem",
                letterSpacing: "0.15em",
                color: "#fff",
                outline: "none",
                boxSizing: "border-box",
              }}
            />
            <button
              style={{
                position: "absolute",
                right: 0,
                top: "50%",
                transform: "translateY(-50%)",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#d3c5ad",
                fontSize: "1.1rem",
                padding: 0,
              }}
              aria-label="Subscribe"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          maxWidth: "1536px",
          margin: "8rem auto 0",
          paddingTop: "2rem",
          borderTop: "1px solid rgba(75,70,61,0.15)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "1rem",
        }}
      >
        <p
          style={{
            fontFamily: "'Noto Serif', serif",
            color: "#6b7280",
            fontSize: "0.6rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            margin: 0,
          }}
        >
          © 2024 MAURYA STUDIOS. ALL RIGHTS RESERVED.
        </p>
        <p
          style={{
            fontFamily: "'Noto Serif', serif",
            color: "#3a3938",
            fontSize: "0.6rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            margin: 0,
          }}
        >
          CRAFTED BY THE NOCTURNAL COLLECTIVE
        </p>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (min-width: 901px) and (max-width: 1200px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}

/* ────────────────────────────────────────────────
   SCROLL PROGRESS BAR
──────────────────────────────────────────────── */
export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "1px",
        background: "rgba(211,197,173,0.15)",
        zIndex: 60,
      }}
    >
      <div
        style={{
          height: "100%",
          background: "#d3c5ad",
          width: `${progress}%`,
          transition: "width 0.1s linear",
        }}
      />
    </div>
  );
}

/* ────────────────────────────────────────────────
   FULL PAGE ASSEMBLY
──────────────────────────────────────────────── */
export default function MauryaStudiosPage() {
  return (
    <div
      style={{
        background: "#141312",
        color: "#e6e2df",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      {/* Google Fonts */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,300;0,400;0,700;1,400&display=swap"
      />

      <ScrollProgress />
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
}
