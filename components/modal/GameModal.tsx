import Image from "next/image";

function GameModal({
  playerPick,
  computerPick,
  gameResult,
  closeModal,
}: {
  playerPick?: string;
  computerPick?: string;
  gameResult: string;
  closeModal: () => void;
}) {
  return (
    <div className="relative py-6 px-12">
      <h1 className="text-4xl text-center mb-4">
        {computerPick ? gameResult : "Waiting Computer’s Bet"}
      </h1>
      <div className="absolute right-3.5 top-3.5">
        <button className="cursor-pointer" onClick={closeModal}>
          <Image src={"/x.svg"} alt="X-button" width={20} height={20} />
        </button>
      </div>
      <div className="flex">
        <div className="flex flex-col flex-1 justify-center items-center gap-4">
          {playerPick && (
            <Image
              src={playerPick}
              className="your-choice-icon"
              alt="Your Choice icon"
              width={200}
              height={160}
            />
          )}
          <p className="text-2xl">Your bet</p>
        </div>
        <div className="flex flex-col flex-1 justify-center items-center gap-4">
          {computerPick ? (
            <Image
              src={computerPick}
              className="your-choice-icon"
              alt="Computer's Choice icon"
              width={200}
              height={160}
            />
          ) : (
            <div className="w-50 h-40 flex flex-1 items-center justify-center gap-3">
              <div className="rounded-full bg-fuchsia-700 w-4 h-4 p-1"> </div>
              <div className="rounded-full bg-fuchsia-500 w-4 h-4 p-1"> </div>
              <div className="rounded-full bg-fuchsia-300 w-4 h-4 p-1"> </div>
            </div>
          )}
          <p className="text-2xl">{"Computer's bet"}</p>
        </div>
      </div>
    </div>
  );
}

export default GameModal;
