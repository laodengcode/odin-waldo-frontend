export default function CharacterMarker({ x, y, name }) {
  return (
    <div
      style={{
        position: "absolute",
        top: `${y * 100}%`,
        left: `${x * 100}%`,
        transform: "translate(-50%, -50%)",
      }}
      title={name}
      className="absolute w-5 h-5 rounded-full bg-green-500 border-2 border-white"
    ></div>
  );
}
