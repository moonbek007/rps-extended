import Image from "next/image";

function Icons({
  icons,
  pick,
}: {
  icons: { name: string; src: string }[];
  pick: ({
    name,
    img,
    position,
  }: {
    name: string;
    img: string;
    position: number;
  }) => void;
}) {
  return (
    <div className="flex flex-row gap-8 flex-wrap">
      {icons.map((icon, index) => {
        return (
          <div
            key={icon.name}
            className="min-w-16 max-w-sm flex flex-col items-center gap-2 flex-1 p-4 hover:bg-[#f8f8f8]"
          >
            <button
              className="flex align-center justify-center cursor-pointer w-full h-full"
              onClick={() =>
                pick({ name: icon.name, img: icon.src, position: index })
              }
            >
              <Image src={icon.src} alt={icon.name} width={120} height={60} />
            </button>
            <p>{icon.name}</p>
          </div>
        );
      })}
    </div>
  );
}

export default Icons;
