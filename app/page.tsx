"use client";

import { useState } from "react";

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

const pickComputerBet = (moves: { name: string; src: string }[]) => {
  const position = Math.floor(Math.random() * moves.length);
  return { name: moves[position].name, img: moves[position].src, position };
};

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [gameState, setGameState] = useState<"start" | "waiting" | "the end">(
    "start",
  );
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

  const handleCloseModal = () => {
    setIsModalOpen(false);
    resetGame();
  };

  const handlePickPlayerBet = (signature: {
    name: string;
    img: string;
    position: number;
  }) => {
    setPlayerBet(signature);
    setGameState("waiting");
    setIsModalOpen(true);
    setTimeout(() => {
      const cmpPick = pickComputerBet(settings.moves);
      handlePickComputerBet(cmpPick);
      console.log(signature, cmpPick);
      if (cmpPick.position === signature.position) {
        setGameResult("Draw");
        return;
      }
      if (cmpPick.position === settings.moves.length - 1) {
        if (signature.position === 0) {
          setGameResult("You win");
        } else {
          setGameResult("You lose");
        }
        return;
      }
      if (cmpPick.position === 0) {
        if (signature.position === settings.moves.length - 1) {
          setGameResult("You lose");
        } else {
          setGameResult("You win");
        }
        return;
      }
      if (cmpPick.position < signature.position) {
        setGameResult("You win");
      } else {
        setGameResult("You lose");
      }
    }, 750);
  };

  const handlePickComputerBet = (signature: {
    name: string;
    img: string;
    position: number;
  }) => {
    setComputerBet(signature);
    setGameState("the end");
  };

  const resetGame = () => {
    setPlayerBet(null);
    setComputerBet(null);
    setGameState("start");
  };

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col justify-between py-12 px-16 bg-white dark:bg-black sm:items-start">
        {isModalOpen && (
          <Modal
            playerPick={playerBet!.img}
            computerPick={computerBet?.img}
            gameState={gameState}
            gameResult={gameResult}
            closeModal={handleCloseModal}
          />
        )}
        <div className="main-display">
          <h1 className="title">ROCK – PAPER – SCISSORS</h1>
          <p className="my-4">
            Rock Paper Scissors is a zero sum game that is usually played by two
            people using their hands and no tools. The idea is to make shapes
            with an outstretched hand where each shape will have a certain
            degree of power and will lead to an outcome.
          </p>
          <p className="my-4">SELECT YOUR BET</p>
          <Icons icons={settings.moves} pick={handlePickPlayerBet} />
        </div>
      </main>
    </div>
  );
}
