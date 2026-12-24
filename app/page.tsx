"use client";

import { useState } from "react";
import { bytesToHex } from "@noble/hashes/utils.js";
import { computeHmacSha3 } from "@/utils/utils";

import Icons from "@/components/Icons";
import Modal from "@/components/Modal";

const icons = [
  { name: "Rock", src: "/rock.png" },
  { name: "Paper", src: "/paper.png" },
  { name: "Scissors", src: "/scissors.png" },
  { name: "Fire", src: "/fire.png" },
  { name: "Water", src: "/water.png" },
  { name: "Sponge", src: "/sponge.png" },
  { name: "Air", src: "/air.png" },
];

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"game" | "settings" | null>(null);

  const [gameState, setGameState] = useState<
    "not started" | "playing" | "the end"
  >("not started");
  const [gameResult, setGameResult] = useState<"You win" | "You lose" | "Draw">(
    "Draw",
  );
  const [playerBet, setPlayerBet] = useState<null | {
    name: string;
    img: string;
    position: number;
  }>(null);
  const [computerBet, setComputerBet] = useState<null | {
    name: string;
    img: string;
    position: number;
  }>(null);
  const [settings, setSettings] = useState({
    numberOfMoves: 3,
    moves: icons.slice(0, 3),
  });

  const [hmacHash, setHmacHash] = useState<string>("");
  const [secretState, setSecretState] = useState<{
    move: { name: string; src: string; position: number };
    key: string;
  } | null>(null);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalType(null);
    resetGame();
  };

  const handlePickPlayerBet = (signature: {
    name: string;
    img: string;
    position: number;
  }) => {
    if (!secretState) return;

    setPlayerBet(signature);
    setGameState("playing");
    setModalType("game");
    setIsModalOpen(true);

    playRockPaperScissors(signature);
  };

  const handlePickComputerBet = (signature: {
    name: string;
    img: string;
    position: number;
  }) => {
    setComputerBet(signature);
  };

  const startNewGame = () => {
    handleChangeGameState("playing");
    const moves = settings.moves;
    const randomIndex =
      window.crypto.getRandomValues(new Uint32Array(1))[0] %
      settings.numberOfMoves;
    const computerMove = moves[randomIndex];

    const randomBytes = window.crypto.getRandomValues(new Uint8Array(32));
    const secretKey = bytesToHex(randomBytes);
    const hash = computeHmacSha3(secretKey, computerMove.name);

    setSecretState({
      move: { ...computerMove, position: randomIndex },
      key: secretKey,
    });
    setHmacHash(hash);

    handlePickComputerBet({
      name: computerMove.name,
      img: computerMove.src,
      position: randomIndex,
    });
  };

  const resetGame = () => {
    setPlayerBet(null);
    setComputerBet(null);
    startNewGame();
  };

  const playRockPaperScissors = (signature: {
    name: string;
    img: string;
    position: number;
  }) => {
    if (!secretState) return;
    if (secretState.move.position === signature.position) {
      setGameResult("Draw");
      return;
    }
    if (secretState.move.position === settings.moves.length - 1) {
      if (signature.position === 0) {
        setGameResult("You win");
      } else {
        setGameResult("You lose");
      }
      return;
    }
    if (secretState.move.position === 0) {
      if (signature.position === settings.moves.length - 1) {
        setGameResult("You lose");
      } else {
        setGameResult("You win");
      }
      return;
    }
    if (secretState.move.position < signature.position) {
      setGameResult("You win");
    } else {
      setGameResult("You lose");
    }
  };

  const handleChangeSettings = (
    action: string,
    payload?: { newIcons: { name: string; src: string }[] },
  ) => {
    if (action === "increment move count") {
      setSettings({
        numberOfMoves: settings.numberOfMoves + 2,
        moves: icons.slice(0, settings.moves.length + 2),
      });
      return;
    }
    if (action === "decrement move count") {
      setSettings({
        numberOfMoves: settings.numberOfMoves - 2,
        moves: icons.slice(0, settings.moves.length - 2),
      });
      return;
    }
    if (action === "change move order") {
      setSettings((prev) => {
        return { ...prev, moves: payload!.newIcons };
      });
    }
  };

  const handleOpenSettings = () => {
    setModalType("settings");
    setIsModalOpen(true);
  };

  const handleChangeGameState = (
    newState: "not started" | "playing" | "the end",
  ) => {
    setGameState(newState);
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col justify-between py-12 px-16 bg-white dark:bg-black sm:items-start">
        {isModalOpen && modalType && (
          <Modal
            modalType={modalType}
            playerPick={playerBet?.img}
            computerPick={computerBet?.img}
            gameState={gameState}
            gameResult={gameResult}
            closeModal={handleCloseModal}
            settings={settings}
            changeSettings={handleChangeSettings}
          />
        )}
        <div className="relative main-display">
          <h1 className="text-2xl text-center">ROCK – PAPER – SCISSORS</h1>
          <button
            className="absolute -top-1.5 right-1 px-1.5 py-1 cursor-pointer bg-gray-100 rounded-md"
            onClick={handleOpenSettings}
          >
            Settings
          </button>
          <p className="my-5 text-[16px]">
            Rock Paper Scissors is a zero sum game that is usually played by two
            people using their hands and no tools. The idea is to make shapes
            with an outstretched hand where each shape will have a certain
            degree of power and will lead to an outcome.
          </p>
          {gameState === "not started" ? (
            <div className="flex justify-center">
              <button
                className="text-2xl cursor-pointer py-2 px-3 rounded-md text-gray-100 bg-purple-700"
                onClick={startNewGame}
              >
                New Game
              </button>
            </div>
          ) : (
            <>
              <p className="my-4 text-center">SELECT YOUR BET</p>
              <Icons icons={settings.moves} pick={handlePickPlayerBet} />
              <p className="text-[20px] my-2">HMAC Values For This Round:</p>
              <p>Key: {secretState?.key}</p>
              <p>Hash: {hmacHash}</p>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
