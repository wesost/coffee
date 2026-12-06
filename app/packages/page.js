import Image from "next/image";
import EventInquiryForm from "./EventInquiryForm";

export const metadata = {
  title: "Private Events & Coffee Catering | Tin Roof Coffee Co.",
  description:
    "Mobile coffee trailer catering for weddings, celebrations, and corporate events. Packages start at $350.",
};

const generalPackages = [
  { name: "The Little Gathering", price: "$350", drinks: 40 },
  { name: "The Gathering", price: "$550", drinks: 75 },
  { name: "The Celebration", price: "$750", drinks: 100 },
];

const weddingPackages = [
  {
    name: "The Wedding Morning",
    price: "$350+",
    drinks: 40,
    text: "A fun addition to getting-ready mornings, showers, and smaller gatherings.",
  },
  {
    name: "The Wedding Celebration",
    price: "$550+",
    drinks: 75,
    text: "A personalized coffee bar for receptions, cocktail hours, and dessert service.",
  },
  {
    name: "The Signature Wedding",
    price: "$750+",
    drinks: 100,
    text: "A more personalized coffee experience with signature drinks and custom details.",
  },
];

const corporatePackages = [
  {
    name: "The Coffee Break",
    price: "$350+",
    drinks: 40,
    text: "A simple way to treat your team to a coffee break.",
  },
  {
    name: "The Team Gathering",
    price: "$550+",
    drinks: 75,
    text: "Perfect for team celebrations, employee appreciation, and company meetings.",
  },
  {
    name: "The Company Experience",
    price: "$750+",
    drinks: 100,
    text: "A customized coffee experience for grand openings, larger gatherings, and customer appreciation events.",
  },
];

const packageOptions = [
  ...generalPackages.map((p) => p.name),
  ...weddingPackages.map((p) => p.name),
  ...corporatePackages.map((p) => p.name),
];

function PackageCards({ packages }) {
  return (
    <div className="cards">
      {packages.map((pkg) => (
        <article className="card package-card" key={pkg.name}>
          <h3>{pkg.name}</h3>
          <p className="package-price">{pkg.price}</p>
          <p className="package-meta">Starting price · {pkg.drinks} drinks · 2 hours</p>
          <p>{pkg.text}</p>
        </article>
      ))}
    </div>
  );
}

export default function PackagesPage() {
  return (
    <main className="page-main">
      <div className="container">
        <p className="eyebrow">Private Events &amp; Coffee Catering</p>
        <h1>Bring a little Tin Roof to your next gathering.</h1>
        <Image
          src="/images/official-trailer.jpg"
          alt="Tin Roof Coffee Co. mobile coffee trailer"
          width={900}
          height={500}
          className="media"
        />
        <p>
          From wedding celebrations to corporate events, Tin Roof Coffee Company
          brings handcrafted coffee, friendly service, and our mobile coffee
          trailer right to you.
        </p>
        <p>
          Whether you&apos;re celebrating with friends and family, treating your
          employees, or hosting a special event, we&apos;d love to be part of it.
          We offer customizable coffee catering packages designed to make your
          event a little more special.
        </p>

        <section className="section" id="weddings">
          <h2>Weddings &amp; Celebrations</h2>
          <p className="package-tagline">A little something special for your big day.</p>
          <p>
            From getting-ready mornings and bridal showers to wedding receptions
            and celebrations, we&apos;re here to bring the coffee to you.
          </p>
          <p>
            Our wedding packages include a personalized drink menu, handcrafted
            drinks, and our mobile coffee trailer. Choose from a selection of our
            favorite drinks or add a signature drink made just for your day.
          </p>
          <PackageCards packages={weddingPackages} />
          <a className="btn btn-primary" href="#inquire">Inquire About Your Date</a>
        </section>

        <section className="section" id="corporate">
          <h2>Corporate Events</h2>
          <p className="package-tagline">Give your team something to look forward to.</p>
          <p>
            Whether you&apos;re planning an employee appreciation day, company
            meeting, grand opening, or customer event, Tin Roof makes it easy to
            bring great coffee to your workplace or gathering.
          </p>
          <p>
            We&apos;ll bring the trailer, prepare a custom event menu, and serve
            handcrafted drinks your guests can enjoy.
          </p>
          <PackageCards packages={corporatePackages} />
          <a className="btn btn-primary" href="#inquire">Request a Quote</a>
        </section>

        <section className="section" id="packages">
          <h2>Our Event Packages</h2>
          <p>
            Each package includes our mobile coffee trailer, two hours of
            service, a curated drink menu, and a set number of drinks.
          </p>
          <p>Inquire about event below.</p>
          <div className="cards">
            {generalPackages.map((pkg) => (
              <article className="card package-card" key={pkg.name}>
                <h3>{pkg.name}</h3>
                <p className="package-price">Starting at {pkg.price}</p>
                <p className="package-meta">Up to {pkg.drinks} drinks</p>
              </article>
            ))}
          </div>
          <p className="section-note">
            Need something a little different? We&apos;d be happy to put together
            a custom package for your event.
          </p>
        </section>

        <section className="section" id="inquire">
          <h2>Let&apos;s Make It Special</h2>
          <p>
            Every event is a little different, and we&apos;d love to hear what
            you&apos;re planning. Tell us a little about your event, and we&apos;ll
            help you find the right coffee package.
          </p>
          <p className="package-tagline">You plan the gathering. We&apos;ll bring the coffee.</p>
          <EventInquiryForm packageOptions={packageOptions} />
        </section>
      </div>
    </main>
  );
}
