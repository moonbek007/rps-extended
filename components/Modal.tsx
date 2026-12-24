import GameModal from "@/components/modal/GameModal";
import SettingsModal from "./modal/SettingsModal";

function Modal({
  modalType,
  playerPick,
  computerPick,
  gameState,
  gameResult,
  closeModal,
  settings,
  changeSettings,
}: {
  modalType: null | string;
  playerPick?: string;
  computerPick?: string;
  gameState: string;
  gameResult: string;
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
  return (
    <div className="rounded-2xl absolute z-10 bg-gray-50 w-175 h-125 ">
      {modalType && modalType === "game" ? (
        <GameModal
          playerPick={playerPick}
          computerPick={computerPick}
          gameResult={gameResult}
          closeModal={closeModal}
        />
      ) : (
        <SettingsModal
          closeModal={closeModal}
          settings={settings}
          changeSettings={changeSettings}
        />
      )}
    </div>
  );
}

export default Modal;
