import Image from "next/image";

const icons = [
  { name: "Rock", src: "/rock.png" },
  { name: "Paper", src: "/paper.png" },
  { name: "Scissors", src: "/scissors.png" },
  { name: "Fire", src: "/fire.png" },
  { name: "Water", src: "/water.png" },
];
function Icons({}) {
  return (
    <div className="flex flex-row gap-8 ">
      {icons.map((icon) => {
        return (
          <div
            key={icon.name}
            className="flex flex-col items-center gap-2 flex-1 p-4 hover:bg-[#f8f8f8]"
          >
            <button className="flex align-center justify-center cursor-pointer w-full h-full">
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
