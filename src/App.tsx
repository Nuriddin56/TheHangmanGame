import React, { useEffect, useState } from "react";

type CategoryKey =
  | "Movies"
  | "Countries"
  | "Animals"
  | "Sports"
  | "Fruits"
  | "Capitals";

const WORDS: Record<CategoryKey, string[]> = {
  Movies: [
    "THELIONKING",
    "INCEPTION",
    "GLADIATOR",
    "TITANIC",
    "INTERSTELLAR",
    "JOKER",
    "AVATAR",
    "IRONMAN",
    "FORRESTGUMP",
    "BATMAN",
  ],
  Countries: [
    "FINLAND",
    "ARGENTINA",
    "INDIA",
    "CANADA",
    "GERMANY",
    "BRAZIL",
    "JAPAN",
    "EGYPT",
    "FRANCE",
    "MEXICO",
  ],
  Animals: [
    "GORILLA",
    "DOLPHIN",
    "CROCODILE",
    "BUTTERFLY",
    "ELEPHANT",
    "KANGAROO",
    "PENGUIN",
    "RABBIT",
    "TIGER",
    "LEOPARD",
  ],
  Sports: [
    "BASKETBALL",
    "CRICKET",
    "SKATEBOARDING",
    "SOCCER",
    "TENNIS",
    "SWIMMING",
    "VOLLEYBALL",
    "RUGBY",
    "BOXING",
    "BADMINTON",
  ],
  Fruits: [
    "APPLE",
    "BANANA",
    "CHERRY",
    "MANGO",
    "PINEAPPLE",
    "STRAWBERRY",
    "WATERMELON",
    "GRAPE",
    "ORANGE",
    "PEACH",
  ],
  Capitals: [
    "LONDON",
    "TUNIS",
    "TOKYO",
    "CAIRO",
    "PARIS",
    "BERLIN",
    "OTTAWA",
    "ROME",
    "MADRID",
    "MOSCOW",
  ],
};

const KEYBOARD = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

export default function App() {
  const [view, setView] = useState<"menu" | "how" | "pick" | "game">("menu");
  const [category, setCategory] = useState<CategoryKey | null>(null);
  const [word, setWord] = useState("");
  const [guessed, setGuessed] = useState<Set<string>>(new Set());
  const [wrongCount, setWrongCount] = useState(0);
  const [maxWrong] = useState(6);
  const [paused, setPaused] = useState(false);
  const [showEnd, setShowEnd] = useState<null | "win" | "lose">(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (view === "game" && category) pickNewWord(category);
  }, [view, category]);

  useEffect(() => {
    if (!word) return;
    const letters = word.split("").filter((c) => c.match(/[A-Z]/));
    const unique = Array.from(new Set(letters));
    const hasAll = unique.every((l) => guessed.has(l));
    if (hasAll) {
      setShowEnd("win");
      setScore((s) => s + 1);
    } else if (wrongCount >= maxWrong) {
      setShowEnd("lose");
    }
  }, [guessed, wrongCount, word, maxWrong]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const key = e.key.toUpperCase();
      if ("ABCDEFGHIJKLMNOPQRSTUVWXYZ".includes(key)) handleGuess(key);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [guessed, paused, showEnd, word]);

  function pickNewWord(cat: CategoryKey) {
    const pool = WORDS[cat];
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setWord(pick);
    setGuessed(new Set());
    setWrongCount(0);
    setPaused(false);
    setShowEnd(null);
  }

  function handleGuess(letter: string) {
    if (paused || showEnd) return;
    if (guessed.has(letter)) return;
    setGuessed((g) => new Set(g).add(letter));
    if (!word.includes(letter)) setWrongCount((w) => w + 1);
  }

  function visibleWord(): (string | null)[] {
    return word
      .split("")
      .map((ch) => (ch.match(/[A-Z]/) ? (guessed.has(ch) ? ch : null) : ch));
  }

  function startCategory(cat: CategoryKey) {
    setCategory(cat);
    setView("game");
  }

  function restartSame() {
    if (!category) return;
    pickNewWord(category);
  }

  function restartMenu() {
    setView("menu");
    setCategory(null);
    setWord("");
    setGuessed(new Set());
    setWrongCount(0);
    setShowEnd(null);
  }

  const TopBar = React.createElement(
    "div",
    {
      className:
        "w-full flex items-center justify-between px-6 py-4 bg-[#0e1a3a]/60 backdrop-blur-md",
    },
    React.createElement(
      "div",
      { className: "font-semibold text-white/90" },
      category ?? "The Hangman Game"
    ),
    React.createElement(
      "div",
      { className: "flex items-center gap-3" },
      React.createElement(
        "div",
        { className: "text-sm text-white/70" },
        `Score: ${score}`
      ),
      React.createElement(
        "button",
        {
          onClick: () => setPaused((p) => !p),
          className:
            "bg-white/10 hover:bg-white/20 transition px-3 py-1 rounded-2xl text-white text-sm",
        },
        paused ? "Resume" : "Pause"
      )
    )
  );

  // Helper for menu/pick/how/game views
  function renderView() {
    if (view === "menu") {
      return React.createElement(
        "div",
        { className: "flex flex-col items-center gap-6 py-12 w-full h-full" },
        React.createElement(
          "h1",
          { className: "text-5xl font-extrabold text-white animate-pulse" },
          "The Hangman"
        ),
        React.createElement(
          "div",
          {
            className:
              "w-64 h-64 rounded-3xl bg-gradient-to-b from-[#1b2448] to-[#1f2a5a] flex items-center justify-center shadow-inner",
          },
          React.createElement(
            "button",
            {
              onClick: () => setView("pick"),
              className:
                "bg-gradient-to-br from-pink-500 to-purple-600 px-6 py-4 rounded-full text-white text-xl shadow-2xl animate-bounce",
            },
            "Play"
          )
        ),
        React.createElement(
          "div",
          { className: "flex gap-4" },
          React.createElement(
            "button",
            {
              onClick: () => setView("how"),
              className:
                "px-6 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition",
            },
            "How to Play"
          ),
          React.createElement(
            "button",
            {
              onClick: () => setScore(0),
              className:
                "px-6 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition",
            },
            "Reset Score"
          )
        )
      );
    }
    if (view === "how") {
      return React.createElement(
        "div",
        { className: "py-8 px-6 w-full flex flex-col items-center" },
        React.createElement(
          "h2",
          { className: "text-3xl text-white font-bold mb-4 animate-pulse" },
          "How to Play"
        ),
        React.createElement(
          "div",
          { className: "grid grid-cols-1 md:grid-cols-3 gap-4 w-full" },
          ["01 Choose a category", "02 Guess letters", "03 Win or lose"].map(
            (title, i) =>
              React.createElement(
                "div",
                {
                  className: "bg-white/5 p-4 rounded-lg text-white/90",
                  key: i,
                },
                React.createElement(
                  "h3",
                  { className: "font-semibold mb-2" },
                  title
                ),
                React.createElement(
                  "p",
                  { className: "text-sm" },
                  [
                    "Pick from categories and a mystery word will be chosen.",
                    "Click letters on the keyboard. Wrong answers increase the hangman.",
                    `Find all letters before ${maxWrong} wrong guesses to win.`,
                  ][i]
                )
              )
          )
        ),
        React.createElement(
          "div",
          { className: "mt-6 flex gap-3" },
          React.createElement(
            "button",
            {
              onClick: () => setView("pick"),
              className:
                "px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-500 transition",
            },
            "Pick Category"
          ),
          React.createElement(
            "button",
            {
              onClick: () => setView("menu"),
              className:
                "px-4 py-2 rounded bg-white/10 text-white hover:bg-white/20 transition",
            },
            "Back"
          )
        )
      );
    }
    if (view === "pick") {
      return React.createElement(
        "div",
        { className: "py-8 px-6 w-full flex flex-col items-center" },
        React.createElement(
          "h2",
          { className: "text-3xl text-white font-bold mb-6 animate-pulse" },
          "Pick a Category"
        ),
        React.createElement(
          "div",
          { className: "grid grid-cols-2 md:grid-cols-3 gap-4 w-full" },
          (Object.keys(WORDS) as CategoryKey[]).map((c) =>
            React.createElement(
              "button",
              {
                key: c,
                onClick: () => startCategory(c),
                className:
                  "py-4 rounded-lg bg-gradient-to-br from-[#143060] to-[#18407a] text-white font-semibold shadow-inner hover:scale-105 transition-transform",
              },
              c
            )
          )
        ),
        React.createElement(
          "div",
          { className: "mt-6" },
          React.createElement(
            "button",
            {
              onClick: () => setView("menu"),
              className:
                "px-4 py-2 rounded bg-white/10 text-white hover:bg-white/20 transition",
            },
            "Back to Menu"
          )
        )
      );
    }
    if (view === "game") {
      return React.createElement(
        "div",
        {
          className:
            "py-6 px-4 relative w-full flex-1 flex flex-col items-center justify-center",
        },
        React.createElement(
          "div",
          { className: "flex-1 flex flex-col w-full h-full" },
          React.createElement(
            "div",
            { className: "flex-1 flex flex-col" },
            React.createElement(
              "div",
              { className: "mb-4 w-full" },
              React.createElement(
                "div",
                {
                  className:
                    "w-full bg-white/5 rounded-lg p-4 flex justify-between text-white",
                },
                React.createElement("div", null, `Category: ${category}`),
                React.createElement(
                  "div",
                  { className: "flex items-center gap-3" },
                  React.createElement(
                    "div",
                    {
                      className:
                        "w-24 h-3 bg-white/10 rounded-full overflow-hidden",
                    },
                    React.createElement("div", {
                      className:
                        "h-full bg-gradient-to-r from-pink-600 to-red-500 transition-all duration-500",
                      style: {
                        width: `${100 - (wrongCount / maxWrong) * 100}%`,
                      },
                    })
                  ),
                  React.createElement("div", { className: "text-2xl" }, "💜")
                )
              )
            ),
            React.createElement(
              "div",
              {
                className:
                  "rounded-lg p-6 bg-gradient-to-b from-[#0e2246] to-[#0b1a3a] flex flex-col flex-1 w-full",
              },
              React.createElement(
                "div",
                {
                  className: "flex justify-center mb-6 flex-wrap gap-3 w-full",
                },
                visibleWord().map((ch, idx) =>
                  React.createElement(
                    "div",
                    {
                      key: idx,
                      className: `w-12 h-14 flex items-center justify-center rounded-md ${
                        ch
                          ? "bg-blue-500 text-white font-semibold animate-pulse"
                          : "bg-white/10 text-white/40"
                      }`,
                    },
                    ch ?? "_"
                  )
                )
              ),
              React.createElement(
                "div",
                { className: "flex flex-col gap-2 mt-4 w-full items-center" },
                KEYBOARD.map((row, ri) =>
                  React.createElement(
                    "div",
                    { key: ri, className: "flex justify-center gap-2 w-full" },
                    row.split("").map((key) =>
                      React.createElement(
                        "button",
                        {
                          key,
                          onClick: () => handleGuess(key),
                          disabled: guessed.has(key) || paused || !!showEnd,
                          className: `flex-1 py-2 rounded-md text-sm font-semibold uppercase ${
                            guessed.has(key)
                              ? "bg-white/20 text-white/60"
                              : "bg-white/5 text-white hover:bg-white/20 transition"
                          }`,
                        },
                        key
                      )
                    )
                  )
                )
              ),
              React.createElement(
                "div",
                { className: "flex items-center justify-between mt-4" },
                React.createElement(
                  "div",
                  { className: "text-white/80 text-sm" },
                  "Tip: click letters or use your keyboard."
                ),
                React.createElement(
                  "div",
                  { className: "flex gap-2" },
                  React.createElement(
                    "button",
                    {
                      onClick: () => setPaused(true),
                      className:
                        "px-3 py-1 rounded bg-white/10 text-white hover:bg-white/20 transition",
                    },
                    "Pause"
                  ),
                  React.createElement(
                    "button",
                    {
                      onClick: restartSame,
                      className:
                        "px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-500 transition",
                    },
                    "New Word"
                  ),
                  React.createElement(
                    "button",
                    {
                      onClick: restartMenu,
                      className:
                        "px-3 py-1 rounded bg-white/10 text-white hover:bg-white/20 transition",
                    },
                    "Exit"
                  )
                )
              )
            )
          )
        ),
        paused &&
          !showEnd &&
          React.createElement(
            "div",
            { className: "absolute inset-0 flex items-center justify-center" },
            React.createElement(
              "div",
              { className: "bg-black/40 p-6 rounded-2xl" },
              React.createElement(
                "div",
                {
                  className:
                    "bg-gradient-to-br from-[#152544] to-[#1d2f54] p-6 rounded-lg text-center text-white",
                },
                React.createElement(
                  "h3",
                  { className: "text-xl font-bold mb-3" },
                  "Paused"
                ),
                React.createElement(
                  "div",
                  { className: "flex flex-col gap-2" },
                  React.createElement(
                    "button",
                    {
                      onClick: () => setPaused(false),
                      className:
                        "px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 transition",
                    },
                    "Resume"
                  ),
                  React.createElement(
                    "button",
                    {
                      onClick: restartSame,
                      className:
                        "px-4 py-2 rounded bg-white/10 hover:bg-white/20 transition",
                    },
                    "New Word"
                  ),
                  React.createElement(
                    "button",
                    {
                      onClick: restartMenu,
                      className:
                        "px-4 py-2 rounded bg-white/10 hover:bg-white/20 transition",
                    },
                    "Exit to Menu"
                  )
                )
              )
            )
          ),
        showEnd &&
          React.createElement(
            "div",
            { className: "absolute inset-0 flex items-center justify-center" },
            React.createElement(
              "div",
              { className: "bg-black/40 p-6 rounded-2xl" },
              React.createElement(
                "div",
                {
                  className: `bg-gradient-to-br ${
                    showEnd === "win"
                      ? "from-[#1b3a6b] to-[#2a1f6b]"
                      : "from-[#6b1b3a] to-[#3a1f2a]"
                  } p-6 rounded-lg text-center text-white`,
                },
                React.createElement(
                  "h3",
                  { className: "text-2xl font-bold mb-3 animate-pulse" },
                  showEnd === "win" ? "You Win 🎉" : "You Lose 😢"
                ),
                React.createElement(
                  "p",
                  { className: "mb-4" },
                  `The word was ${word}.`
                ),
                React.createElement(
                  "div",
                  { className: "flex gap-2 justify-center" },
                  React.createElement(
                    "button",
                    {
                      onClick: restartSame,
                      className:
                        "px-4 py-2 rounded bg-blue-600 hover:bg-blue-500 transition",
                    },
                    showEnd === "win" ? "Next Word" : "Try Again"
                  ),
                  React.createElement(
                    "button",
                    {
                      onClick: restartMenu,
                      className:
                        "px-4 py-2 rounded bg-white/10 hover:bg-white/20 transition",
                    },
                    "Exit"
                  )
                )
              )
            )
          )
      );
    }
  }

  return React.createElement(
    "div",
    {
      className:
        "w-screen h-screen bg-gradient-to-b from-[#0f1724] via-[#0b1b3a] to-[#12103a] flex flex-col",
    },
    React.createElement(
      "div",
      { className: "flex-1 flex justify-center items-center p-6" },
      React.createElement(
        "div",
        {
          className:
            "w-full h-full rounded-2xl bg-gradient-to-b from-[#11142b] to-[#0b1630] shadow-2xl flex flex-col overflow-hidden",
        },
        TopBar,
        React.createElement(
          "div",
          {
            className:
              "flex-1 flex flex-col justify-center items-center overflow-auto w-full",
          },
          renderView()
        )
      )
    )
  );
}
