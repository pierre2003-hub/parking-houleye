import Image from "next/image";
import EntranceMotion from "./entrance-motion";

const specifications = [
  { label: "Puissance", value: "550 ch", detail: "V8 biturbo" },
  { label: "0 à 100 km/h", value: "3,8 s", detail: "Sensations immédiates" },
  { label: "Transmission", value: "Intégrale", detail: "Porsche Traction Management" },
  { label: "Places", value: "4 places", detail: "Confort grand tourisme" },
];

const benefits = [
  "Kilométrage généreux inclus",
  "Assurance tous risques",
  "Livraison à l’adresse de votre choix",
];

const recommendations = [
  {
    name: "Chevrolet Camaro",
    detail: "Le caractère américain",
    image: "/images/camaro-showroom.jpg",
    alt: "Coupé sportif blanc dans un showroom sombre",
  },
  {
    name: "Camaro bleue",
    detail: "Une échappée en plein air",
    image: "/images/camaro-desert.jpg",
    alt: "Coupé sportif bleu sur une route en plein désert",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="M4.25 10h11.5m-4.5-4.5 4.5 4.5-4.5 4.5" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      aria-hidden="true"
      className="play-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      <path d="m7.25 4.75 8 5.25-8 5.25V4.75Z" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="site-header">
        <a aria-label="HOULEYE, accueil" className="wordmark" href="#">
          HOU<span>L</span>EYE
          <span className="wordmark-dot" />
        </a>
        <nav aria-label="Navigation principale" className="main-nav">
          <a href="#experience">L’expérience</a>
          <a href="#details">La voiture</a>
          <a href="#selection">La sélection</a>
        </nav>
        <a className="header-link" href="#reservation">
          Trouver ma voiture <ArrowIcon />
        </a>
      </header>

      <main>
        <section aria-labelledby="car-title" className="car-section">
          <div className="page-shell">
            <div className="breadcrumb">
              <a href="#">Accueil</a>
              <span aria-hidden="true">/</span>
              <a href="#selection">Grand tourisme</a>
              <span aria-hidden="true">/</span>
              <span>Porsche Panamera Turbo</span>
            </div>

            <div className="car-heading">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-line" />
                  GRAND TOURISME · PORSCHE
                </p>
                <h1 id="car-title">
                  Porsche <span>Panamera Turbo</span>
                </h1>
              </div>
              <div className="rating" aria-label="Note de 4,9 sur 5">
                <span aria-hidden="true">★</span>
                <strong>4,9</strong>
                <span className="rating-count">· 28 avis</span>
              </div>
            </div>

            <EntranceMotion>
              <div className="visual-column">
                <div className="hero-visual">
                  <Image
                    alt="Porsche Panamera Turbo noire, vue arrière sur la route"
                    className="hero-image"
                    fill
                    priority
                    sizes="(max-width: 760px) 100vw, (max-width: 1100px) 65vw, 780px"
                    src="/images/porsche-hero.jpg"
                  />
                  <div className="image-shade" />
                  <div className="image-caption">
                    <span className="image-index">01 — 03</span>
                    <span className="image-caption-label">La route vous appartient.</span>
                  </div>
                  <div className="video-card">
                    <video
                      aria-label="Vidéo de voiture en mouvement"
                      controls
                      playsInline
                      preload="metadata"
                      poster="/images/porsche-hero.jpg"
                    >
                      <source src="/video/porsche-drive.mp4" type="video/mp4" />
                      Votre navigateur ne prend pas en charge les vidéos HTML5.
                    </video>
                    <span className="video-label">
                      <PlayIcon /> EN MOUVEMENT
                    </span>
                  </div>
                </div>

                <div className="visual-meta">
                  <p>
                    <span className="status-dot" />
                    Disponible à Paris et en Île-de-France
                  </p>
                  <a href="#experience">
                    Voir l’expérience <ArrowIcon />
                  </a>
                </div>
              </div>

              <aside aria-label="Tarif et réservation" className="booking-card" id="reservation">
                <div className="booking-topline">
                  <span>Votre prochaine échappée</span>
                  <span className="booking-mark" aria-hidden="true">H.</span>
                </div>
                <p className="price-label">À partir de</p>
                <p className="price">
                  <strong>240 €</strong>
                  <span>/ jour</span>
                </p>
                <p className="price-note">Tarif dégressif dès 3 jours de location</p>

                <div aria-label="Inclus dans la location" className="benefit-list">
                  {benefits.map((benefit) => (
                    <p key={benefit}>
                      <span aria-hidden="true">✓</span>
                      {benefit}
                    </p>
                  ))}
                </div>

                <a className="booking-button" href="#details">
                  Découvrir la voiture <ArrowIcon />
                </a>
                <p className="booking-footnote">
                  Sans frais cachés <span aria-hidden="true">·</span> Annulation flexible
                </p>

                <div className="booking-contact">
                  <span className="contact-avatar" aria-hidden="true">H</span>
                  <p>
                    Une question avant de partir ?
                    <span>Notre équipe vous accompagne</span>
                  </p>
                </div>
              </aside>
            </EntranceMotion>

            <div aria-label="Caractéristiques principales" className="spec-strip">
              {specifications.map((specification, index) => (
                <div className="spec-item" key={specification.label}>
                  <span className="spec-number">0{index + 1}</span>
                  <div>
                    <p className="spec-label">{specification.label}</p>
                    <p className="spec-value">{specification.value}</p>
                    <p className="spec-detail">{specification.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="experience-title" className="experience-section" id="experience">
          <div className="experience-inner page-shell">
            <div className="experience-heading">
              <p className="eyebrow eyebrow-light">
                <span className="eyebrow-line" />
                FAITE POUR ALLER PLUS LOIN
              </p>
              <h2 id="experience-title">
                Une présence rare.
                <br />
                <span>Un confort sans détour.</span>
              </h2>
            </div>
            <div className="experience-copy">
              <p>
                Le tempérament d’une sportive, l’espace d’une berline. La
                Panamera transforme chaque trajet en parenthèse — que la route
                vous mène à un rendez-vous ou beaucoup plus loin.
              </p>
              <a className="text-link" href="#details">
                Explorer ses caractéristiques <ArrowIcon />
              </a>
              <div className="experience-aside">
                <span aria-hidden="true">“</span>
                <p>Le plaisir de conduire, sans rien laisser au hasard.</p>
              </div>
            </div>
            <div className="experience-image">
              <Image
                alt="Porsche Panamera roulant sur une route au crépuscule"
                fill
                sizes="(max-width: 760px) 100vw, 45vw"
                src="/images/porsche-hero.jpg"
              />
              <span>TAILLÉE POUR PRENDRE LA ROUTE</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="details-title" className="details-section" id="details">
          <div className="page-shell details-inner">
            <div className="details-intro">
              <p className="eyebrow">
                <span className="eyebrow-line" />
                L’ART DU GRAND TOURISME
              </p>
              <h2 id="details-title">
                Tout ce qu’il faut.
                <br />
                <span>Rien de superflu.</span>
              </h2>
            </div>
            <div className="details-grid">
              <article>
                <span className="detail-index">01 / MOTORISATION</span>
                <h3>La puissance, en finesse.</h3>
                <p>
                  Un V8 biturbo réactif et une boîte PDK à huit rapports.
                  Chaque accélération reste précise, chaque kilomètre maîtrisé.
                </p>
              </article>
              <article>
                <span className="detail-index">02 / À BORD</span>
                <h3>Le confort prend la route.</h3>
                <p>
                  Quatre places généreuses, une sellerie pensée pour les longs
                  trajets et l’espace pour voyager l’esprit léger.
                </p>
              </article>
              <article>
                <span className="detail-index">03 / INCLUS</span>
                <h3>Vous n’avez qu’à partir.</h3>
                <p>
                  Assurance tous risques et livraison à votre adresse incluses.
                  Notre équipe reste disponible avant et pendant votre location.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section aria-labelledby="selection-title" className="selection-section" id="selection">
          <div className="page-shell">
            <div className="selection-heading">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-line" />
                  À VOUS DE CHOISIR LA SUITE
                </p>
                <h2 id="selection-title">D’autres belles échappées.</h2>
              </div>
              <a className="text-link" href="#reservation">
                Tout le parc <ArrowIcon />
              </a>
            </div>
            <div className="recommendation-grid">
              {recommendations.map((car, index) => (
                <article className="recommendation-card" key={car.name}>
                  <div className="recommendation-image">
                    <Image
                      alt={car.alt}
                      fill
                      sizes="(max-width: 760px) 100vw, 50vw"
                      src={car.image}
                    />
                    <span>0{index + 1} / 02</span>
                  </div>
                  <div className="recommendation-copy">
                    <div>
                      <h3>{car.name}</h3>
                      <p>{car.detail}</p>
                    </div>
                    <a aria-label={`Découvrir ${car.name}`} href="#reservation">
                      <ArrowIcon />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a aria-label="HOULEYE, accueil" className="wordmark wordmark-footer" href="#">
          HOU<span>L</span>EYE<span className="wordmark-dot" />
        </a>
        <p>Le plaisir de conduire, autrement.</p>
        <span>© HOULEYE 2026</span>
      </footer>
    </>
  );
}
