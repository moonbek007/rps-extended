import { useRef } from "react";
import Image from "next/image";

function SettingsModal({
  closeModal,
  settings,
  changeSettings,
}: {
  closeModal: () => void;
  settings: {
    numberOfMoves: number;
    moves: {
      name: string;
      src: string;
    }[];
  };
  changeSettings: (
    action: string,
    payload?: { newIcons: { name: string; src: string }[] },
  ) => void;
}) {
  const dragItem = useRef<number | null>(null);
  const dragOverItem = useRef<number | null>(null);

  const handleChangeMoveOrder = () => {
    const _items = [...settings.moves];

    if (dragItem.current === null || dragOverItem.current === null) return;
    const draggedItemContent = _items.splice(dragItem.current, 1)[0];

    _items.splice(dragOverItem.current, 0, draggedItemContent);

    dragItem.current = null;
    dragOverItem.current = null;
    changeSettings("change move order", { newIcons: _items });
  };

  const handleIncrement = () => {
    changeSettings("increment move count");
  };

  const handleDecrement = () => {
    changeSettings("decrement move count");
  };
  return (
    <div className="relative py-6 px-12">
      <h1 className="text-2xl">Settings</h1>
      <div className="absolute right-3.5 top-3.5">
        <button className="cursor-pointer" onClick={closeModal}>
          <Image src={"/x.svg"} alt="X-button" width={20} height={20} />
        </button>
      </div>
      <div className="flex gap-2 items-center">
        <p>Number of Moves Available: </p>
        <div className="flex flex-row gap-3 py-2.5 px-2 bg-gray-50 rounded-xl">
          <button
            className="cursor-pointer disabled:opacity-30"
            disabled={settings.numberOfMoves === 3}
            onClick={handleDecrement}
          >
            -
          </button>
          <span>{settings.numberOfMoves}</span>
          <button
            className="cursor-pointer disabled:opacity-30"
            disabled={settings.numberOfMoves === 7}
            onClick={handleIncrement}
          >
            +
          </button>
        </div>
      </div>
      <div className="flex flex-row gap-8 flex-wrap">
        {settings.moves.map((icon, index) => {
          return (
            <div
              key={icon.name}
              draggable
              onDragStart={() => (dragItem.current = index)}
              onDragEnter={() => (dragOverItem.current = index)}
              onDragEnd={handleChangeMoveOrder}
              onDragOver={(e) => e.preventDefault()} // Required to allow dropping
              className="min-w-14 max-w-xs flex flex-col items-center gap-2 flex-1 p-2 hover:bg-[#f8f8f8]"
            >
              <Image src={icon.src} alt={icon.name} width={120} height={60} />
              <p>{icon.name}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SettingsModal;
