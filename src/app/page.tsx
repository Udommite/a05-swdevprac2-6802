import Banner from "@/components/Banner";
import Card from "@/components/Card";

const venues = [
  { venueName: "The Bloom Pavilion", imgSrc: "/img/bloom.jpg" },
  { venueName: "Spark Space", imgSrc: "/img/sparkspace.jpg" },
  { venueName: "The Grand Table", imgSrc: "/img/grandtable.jpg" },
];

export default function Home() {
  return (
    <div className="mx-auto flex w-full flex-col gap-8 px-6 py-8">
      <Banner />
      <section
        aria-label="Venue cards"
        className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
      >
        {venues.map((venue) => (
          <Card
            key={venue.venueName}
            venueName={venue.venueName}
            imgSrc={venue.imgSrc}
          />
        ))}
      </section>
    </div>
  );
}
