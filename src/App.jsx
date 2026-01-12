import { useState } from 'react'
import Player from './components/Player'
import GameBoard from './components/GameBoard'
import Log from "./components/Log"
import { WINNING_COMBINATIONS } from "./components/Winning-Combination"
import GameOver from './components/GameOver'


const PLAYERS = {
  X: 'Player 1',
  O: 'Player 2'
}

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
];

const deriveActivePlayer = (gameTurns) => {

  let currentPlayer = "X"

  if (gameTurns.length > 0 && gameTurns[0].player === "X") {
    currentPlayer = "O"
  }
  return currentPlayer;
}
const deriveGameBoard = (gameTurns) => {
  let gameBoard = [...initialGameBoard.map(array => [...array])];

  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;

    gameBoard[row][col] = player;
  }
  return gameBoard;
}




const deriveWinner = (gameBoard, players) => {
  let winner;

  for (const Combination of WINNING_COMBINATIONS) {
    const firstSquareSymbol = gameBoard[Combination[0].row][Combination[0].column]
    const secondSquareSymbol = gameBoard[Combination[1].row][Combination[1].column]
    const thirdSquareSymbol = gameBoard[Combination[2].row][Combination[2].column]

    if (firstSquareSymbol &&
      firstSquareSymbol === secondSquareSymbol &&
      firstSquareSymbol === thirdSquareSymbol
    ) {
      winner = players[firstSquareSymbol];
      console.log("winner found:", winner)
    }
  }

  return winner;
}

function App() {
  const [gameTurns, setGameturns] = useState([])
  const [players, setPlayers] = useState(PLAYERS)
  // const [activePlayer, setActivePlayer] = useState('X')
  const activePlayer = deriveActivePlayer(gameTurns)
  const gameBoard = deriveGameBoard(gameTurns)
  const winner = deriveWinner(gameBoard, players)
  const hasDraw = gameTurns.length === 9 && !winner;
  const handleSelectSquare = (rowIndex, colIndex) => {
    // setActivePlayer((curActivePlayer) => (curActivePlayer === "X" ? "O" : "X"))
    setGameturns((prevTurns) => {

      const currentPlayer = deriveActivePlayer(prevTurns)

      const updatedTurns = [
        { square: { row: rowIndex, col: colIndex }, player: currentPlayer },
        ...prevTurns
      ]


      return updatedTurns;
    });
  }

  const handleRestartGame = () => {
    setGameturns([]);
  }

  const handlePlayerNameChange = (symbol, newName) => {
    setPlayers(prevPlayers => {
      return {
        ...prevPlayers,
        [symbol]: newName
      }
    })
  }

  return (
    <>
      <main>
        <header>
          <img src="/Images/game-logo.png" alt="" />
          <div id="game-container">
            <ol id="players" className="highlight-player">
              <Player
                initialName={PLAYERS.X}
                symbol="X"
                isActive={activePlayer === "X"}
                onChangeName={handlePlayerNameChange} />
              <Player
                initialName={PLAYERS.O}
                symbol="O"
                isActive={activePlayer === "O"}
                onChangeName={handlePlayerNameChange} />
            </ol>
            {(winner || hasDraw) && <GameOver winner={winner} onRestart={handleRestartGame} />}
            <GameBoard onSelectSquare={handleSelectSquare}
              board={gameBoard} />
          </div>
          <Log turns={gameTurns} />
        </header>

      </main>
    </>
  )
}

export default App
