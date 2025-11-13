export default function TargetBox({ x, y, characters, onSelect }) {
  const style = {
    position: "absolute",
    top: `${y * 100}%`,
    left: `${x * 100}%`,
    transform: "translate(-50%, -50%)",
  };

  return (
    <div
      style={style}
      className="absolute bg-white shadow rounded-lg p-2 border border-gray-300"
    >
      {characters.map((c) => (
        <button
          key={c.id}
          onClick={() => onSelect(c.id)}
          className="block w-full text-left px-2 py-1 hover:bg-gray-100"
        >
          {c.name}
        </button>
      ))}
    </div>
  );
}
