import { useEffect, useState } from "react";
import { getGames } from "../api";
import { Link } from "react-router-dom";

export default function Home() {
  const [games, setGames] = useState([]);

  useEffect(() => {
    getGames().then((res) => setGames(res.data));
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-center">Where’s Waldo 🧢</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {games.map((g) => (
          <Link
            key={g.id}
            to={`/game/${g.id}`}
            className="rounded-xl overflow-hidden shadow hover:shadow-lg transition"
          >
            <img src={g.imageUrl} alt={g.title} className="w-full object-cover" />
            <div className="p-3 text-center font-medium">{g.title}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
