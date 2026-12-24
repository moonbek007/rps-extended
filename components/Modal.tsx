import GameModal from "@/components/modal/GameModal";

function Modal({
  playerPick,
  computerPick,
  gameState,
  gameResult,
  closeModal,
}: {
  playerPick: string;
  computerPick?: string;
  gameState: string;
  gameResult: string;
  closeModal: () => void;
}) {
  return (
    <div className="rounded-2xl absolute bg-gray-50 w-175 h-125 ">
      <GameModal
        playerPick={playerPick}
        computerPick={computerPick}
        gameResult={gameResult}
        closeModal={closeModal}
      />
    </div>
  );
}

export default Modal;
