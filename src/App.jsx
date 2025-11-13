import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Game from "./pages/Game";
import Score from "./pages/Score";
import {Toaster} from "react-hot-toast";

export default function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/game/:id" element={<Game />} />
      <Route path="/score" element={<Score />} />
    </Routes>
    <Toaster position="top-center"/>
</>
  );
}
