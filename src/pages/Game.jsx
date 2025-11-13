import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getGame, startSession, validateCharacter } from "../api";
import Timer from "../components/Timer";
import TargetBox from "../components/TargetBox";
import CharacterMarker from "../components/CharacterMarker";
import toast from "react-hot-toast";

export default function Game() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [game, setGame] = useState(null);
  const [sessionId, setSessionId] = useState(null);
  const [found, setFound] = useState([]);
  const [clickPos, setClickPos] = useState(null);

  useEffect(() => {
    async function load() {
      const gameData = await getGame(id);
      setGame(gameData.data);
      const session = await startSession(id);
      setSessionId(session.data.sessionId);
    }
    load();
  }, [id]);

  if (!game) return <div className="p-6">Loading...</div>;

  const handleImageClick = (e) => {
    const rect = e.target.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setClickPos({ x, y });
  };

  const handleValidate = async (characterId) => {
    const res = await validateCharacter({
      gameId: id,
      characterId,
      clickX_pct: clickPos.x,
      clickY_pct: clickPos.y,
    });

    if (res.data.correct) {
      const foundChar = game.characters.find(c => c.id === characterId);
      toast.success(`🎉 You found ${foundChar?.name || "someone"}!`);
      setFound((prev) => [...prev, characterId]);

      if (found.length + 1 === game.characters.length) {
        toast.success("🏆 All characters found! Great job!");
        navigate("/score", {
          state: { sessionId, gameId: id },
        });
      }
    } else {
      toast.error("❌ Not quite right! Try again!");
    }

    setClickPos(null);
  };

  return (
    <div className="relative flex flex-col items-center p-4">
      <h2 className="text-2xl mb-2">{game.title}</h2>
      <Timer />
      <div className="relative inline-block">
        <img
          src={game.imageUrl}
          alt={game.title}
          onClick={handleImageClick}
          className="max-w-full rounded cursor-crosshair"
        />

        {clickPos && (
          <TargetBox
            x={clickPos.x}
            y={clickPos.y}
            characters={game.characters.filter((c) => !found.includes(c.id))}
            onSelect={handleValidate}
          />
        )}

        {game.characters
          .filter((c) => found.includes(c.id))
          .map((c) => (
            <CharacterMarker key={c.id} x={c.x_pct} y={c.y_pct} name={c.name} />
          ))}
      </div>
    </div>
  );
}

