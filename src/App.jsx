import React, { useState } from "react";

const CHOICES = ["Rock", "Paper", "Scissors"];
const EMOJIS = { Rock: "🪨", Paper: "📃", Scissors: "✂️" };

export default function App() {
  const [userScore, setUserScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [round, setRound] = useState(0);
  const [userMove, setUserMove] = useState(null);
  const [computerMove, setComputerMove] = useState(null);
  const [message, setMessage] = useState("Let's play! 5 rounds to win.");
  const [gameOver, setGameOver] = useState(false);
  const [history, setHistory] = useState([]);

  const determineWinner = (user, computer) => {
    if (user === computer) return "Draw";
    if (
      (user === "Rock" && computer === "Scissors") ||
      (user === "Paper" && computer === "Rock") ||
      (user === "Scissors" && computer === "Paper")
    ) {
      return "User";
    }
    return "Computer";
  };

  const handleMove = (move) => {
    if (gameOver) return;

    const compMove = CHOICES[Math.floor(Math.random() * 3)];
    setUserMove(move);
    setComputerMove(compMove);

    const result = determineWinner(move, compMove);
    const newRound = round + 1;
    setRound(newRound);

    let newUserScore = userScore;
    let newComputerScore = computerScore;
    let roundText = "";

    if (result === "User") {
      newUserScore += 1;
      setUserScore(newUserScore);
      roundText = "You win! ✅";
      setMessage(roundText);
    } else if (result === "Computer") {
      newComputerScore += 1;
      setComputerScore(newComputerScore);
      roundText = "Computer wins! ❌";
      setMessage(roundText);
    } else {
      roundText = "It's a draw! 🤝";
      setMessage(roundText);
    }

    setHistory((prev) => [
      ...prev,
      { round: newRound, user: move, computer: compMove, result: roundText },
    ]);

    if (newRound === 5) {
      setGameOver(true);
      if (newUserScore > newComputerScore) {
        setMessage("GAME OVER: YOU WIN THE MATCH! 🎉✨");
      } else if (newComputerScore > newUserScore) {
        setMessage("GAME OVER: COMPUTER WINS THE MATCH! 🤖💀");
      } else {
        setMessage("GAME OVER: IT'S A TIE! 🤝");
      }
    }
  };

  const resetGame = () => {
    setUserScore(0);
    setComputerScore(0);
    setRound(0);
    setUserMove(null);
    setComputerMove(null);
    setMessage("Let's play! 5 rounds to win.");
    setGameOver(false);
    setHistory([]);
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", padding: "40px", backgroundColor: "#f9f9f9", minHeight: "100vh" }}>
      <h1 style={{ color: "#333" }}>Rock Paper Scissors</h1>
      <h3 style={{ color: "#666" }}>Round: {round} / 5</h3>

      <div style={{ display: "flex", justifyContent: "center", gap: "60px", margin: "40px 0" }}>
        <div style={{ padding: "20px", border: "2px solid #ddd", borderRadius: "20px", backgroundColor: "#fff", width: "150px", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}>
          <h4 style={{ margin: "0 0 10px 0", color: "#888" }}>COMPUTER</h4>
          <div style={{ fontSize: "60px", marginBottom: "10px" }}>{computerMove ? EMOJIS[computerMove] : "❓"}</div>
          <p style={{ fontSize: "24px", fontWeight: "bold", margin: 0 }}>{computerScore}</p>
        </div>
        
        <div style={{ padding: "20px", border: "2px solid #ddd", borderRadius: "20px", backgroundColor: "#fff", width: "150px", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}>
          <h4 style={{ margin: "0 0 10px 0", color: "#888" }}>YOU</h4>
          <div style={{ fontSize: "60px", marginBottom: "10px" }}>{userMove ? EMOJIS[userMove] : "❓"}</div>
          <p style={{ fontSize: "24px", fontWeight: "bold", margin: 0 }}>{userScore}</p>
        </div>
      </div>

      <p style={{ fontSize: "22px", fontWeight: "600", color: "#444", minHeight: "33px" }}>{message}</p>

      {!gameOver ? (
        <div style={{ marginTop: "30px" }}>
          {CHOICES.map((choice) => (
            <button
              key={choice}
              onClick={() => handleMove(choice)}
              style={{
                fontSize: "40px",
                margin: "0 15px",
                padding: "20px",
                borderRadius: "20px",
                border: "2px solid #eee",
                cursor: "pointer",
                backgroundColor: "#fff",
                transition: "all 0.2s",
                boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
              }}
              onMouseOver={(e) => (e.currentTarget.style.borderColor = "#ccc")}
              onMouseOut={(e) => (e.currentTarget.style.borderColor = "#eee")}
              onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.92)")}
              onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
            >
              {EMOJIS[choice]}
              <div style={{ fontSize: "14px", marginTop: "5px", color: "#888", fontWeight: "normal" }}>{choice}</div>
            </button>
          ))}
        </div>
      ) : (
        <div style={{ marginTop: "30px" }}>
          <button
            onClick={resetGame}
            style={{
              fontSize: "18px",
              padding: "15px 40px",
              borderRadius: "12px",
              backgroundColor: "#333",
              color: "white",
              border: "none",
              cursor: "pointer",
              fontWeight: "bold",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
              transition: "transform 0.1s"
            }}
            onMouseDown={(e) => (e.currentTarget.style.transform = "scale(0.95)")}
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            Play Again
          </button>
        </div>
      )}

      {history.length > 0 && (
        <div style={{ marginTop: "50px", maxWidth: "400px", margin: "50px auto 0 auto", textAlign: "left" }}>
          <h3 style={{ borderBottom: "1px solid #ddd", paddingBottom: "10px", color: "#555" }}>Match History</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {history.map((h, i) => (
              <li key={i} style={{ padding: "10px 0", borderBottom: "1px solid #eee", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>
                  <strong>Rnd {h.round}:</strong> {EMOJIS[h.user]} vs {EMOJIS[h.computer]}
                </span>
                <span style={{ fontSize: "14px", color: "#666" }}>{h.result}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}