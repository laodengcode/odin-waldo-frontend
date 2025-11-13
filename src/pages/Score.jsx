import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { submitScore, getLeaderboard } from "../api";

export default function Score() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    if (state?.gameId) {
      getLeaderboard(state.gameId).then((res) =>
        setLeaderboard(res.data)
      );
    }
  }, [state]);

  const handleSubmit = async () => {
    if (!name.trim()) return;
    await submitScore({ sessionId: state.sessionId, playerName: name });
    alert("Score submitted!");
    navigate("/");
  };

  if (!state) return <div>Invalid session</div>;

  return (
    <div className="p-6 text-center">
      <h1 className="text-3xl mb-4">You found them all! 🎉</h1>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
        className="border p-2 rounded mb-4"
      />
      <button
        onClick={handleSubmit}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Submit Score
      </button>

      <h2 className="text-2xl mt-6 mb-2">🏆 Leaderboard</h2>
      <div className="max-w-md mx-auto text-left">
        {leaderboard.map((entry, i) => (
          <div key={entry.id} className="flex justify-between py-1 border-b">
            <span>{i + 1}. {entry.playerName}</span>
            <span>{entry.elapsedSeconds}s</span>
          </div>
        ))}
      </div>
    </div>
  );
}
