import InteractiveCard from "@/components/InteractiveCard";

type CardProps = {
  venueName: string;
  imgSrc: string;
};

export default function Card({ venueName, imgSrc }: CardProps) {
  return (
    <InteractiveCard>
      <div>
        <div>
          <img
            src={imgSrc}
            alt={venueName}
            className="h-64 w-full object-cover"
          />
        </div>
        <div className="p-5">
          <h2 className="text-2xl font-semibold text-slate-900">{venueName}</h2>
        </div>
      </div>
    </InteractiveCard>
  );
}
