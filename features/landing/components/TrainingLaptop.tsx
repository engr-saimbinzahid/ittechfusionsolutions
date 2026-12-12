import Image from "next/image";

export function TrainingLaptop({
  image = "/landing/card_training_lab.webp",
}: {
  image?: string;
}) {
  return (
    <div className="laptop">
      <div className="screen">
        <Image
          src={image}
          alt="Computer workstations in a technical training lab"
          width={740}
          height={535}
          sizes="(max-width:760px) 90vw, 45vw"
        />
      </div>
      <div className="base" />
    </div>
  );
}
