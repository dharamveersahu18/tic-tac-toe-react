import { useState } from "react";

function Square({ value, onSquareClick }) {
  return (
    <button
      className=" w-24 h-24 border-2 border-gray-600 text-5xl font-bold rounded-xl  hover:bg-gray-700 hover:scale-105 transition duration-200 flex items-center justify-center shadow-lg"
      onClick={onSquareClick}
    >
      <span
        className={
          value === "X" ? "text-blue-400" : value === "O" ? "text-red-400" : ""
        }
      >
        {value}
      </span>
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (calculateWinner(squares) || squares[i]) {
      return;
    }

    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = `🏆  Winner: ${winner}`;
  } else {
    status = `🎮 Next Player: ${xIsNext ? "X" : "O"}`;
  }
  return (
    <div className="flex flex-col items-center">
      <h2 className="text-3xl font-bold text-blue-400 mb-6"> Tic Tac Toe</h2>
      <div className="text-xl font-semibold text-yellow-300 mb-5">
        {status}{" "}
      </div>
      <div className=" grid grid-cols-3 gap-3">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />

        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />

        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </div>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }
  const moves = history.map((squares, move) => {
    let description;

    if (move > 0) {
      description = "GO to move #  " + move;
    } else {
      description = "Go to game Start";
    }

    return (
      <li key={move}>
        <button
          onClick={() => jumpTo(move)}
          className="w-full bg-blue-600 hover:bg-700 text-white py-2 rounded-lg transition"
        >
          {description}
        </button>
      </li>
    );
  });

  return (
    <div className="min-h-screen  bg-gradient-to-br from-gray-900 to-black flex justisfy-center items-center p-8">
      <div className="bg-gray-900 p-8 rounded-2xl shadow-2xl flex gap-10">
        <div>
          <Board
            xIsNext={xIsNext}
            squares={currentSquares}
            onPlay={handlePlay}
          />
          <button
            onClick={() => {
              setHistory([Array(9).fill(null)]);
              setCurrentMove(0);
            }}
            className="mt-6 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
          >
            🔄 Restart Game
          </button>
        </div>

        <div className=" w-64">
          <h2 className="text-white text-2xl font-bold mb-4">Game History</h2>
          <ol className="spaces-y-2 max-h-96 overflow-auto">{moves}</ol>
        </div>
      </div>
    </div>
  );
}
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
