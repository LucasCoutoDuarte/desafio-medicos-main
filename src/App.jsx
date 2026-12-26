import { Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import SejaVoluntario from "./pages/sejaVoluntario/SejaVoluntario";
import NaoEncontrada from "./pages/naoEncontrada/NaoEncontrada";
import Header from "./components/header/Header";
import Footer from "./components/footer/Footer";
import useScrollToLocation from "./hooks/useScrollToLocation";

export default function App() {
  useScrollToLocation();

  return (
    <>
      <a className="skipLink" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/voluntario" element={<SejaVoluntario />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
