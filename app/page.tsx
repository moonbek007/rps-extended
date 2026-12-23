import Icons from "@/components/Icons";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col justify-between py-12 px-16 bg-white dark:bg-black sm:items-start">
        <div className="main-display">
          <h1 className="title">ROCK – PAPER – SCISSORS</h1>
          <p className="my-4">
            Rock Paper Scissors is a zero sum game that is usually played by two
            people using their hands and no tools. The idea is to make shapes
            with an outstretched hand where each shape will have a certain
            degree of power and will lead to an outcome.
          </p>
          <p className="my-4">SELECT YOUR BET</p>
          <Icons />
        </div>
      </main>
    </div>
  );
}
