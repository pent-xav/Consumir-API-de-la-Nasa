import APOD from "./components/APOD";

function App() {
  return (
    <div>
      <h1 className="text-center mt-3">NASA Photo of the Day</h1>
      <APOD />

      {/* Sección del divulgador */}
      <div className="container mt-5">
        <h2>Divulgador Científico: Javier Santaolalla</h2>
        <p>
          Javier Santaolalla es un físico de partículas, ingeniero de telecomunicaciones y doctor —quien colaboró en proyectos de alto nivel como el CERN— que decidió dedicar su carrera a la divulgación científica. Con un estilo accesible, cercano y a veces humorístico, Santaolalla ha logrado acercar conceptos complejos de la física y del universo a un público amplio. A través de sus canales de YouTube (como Date un Vlog / Date un Voltio), conferencias, libros y proyectos educativos, inspira a jóvenes y adultos a interesarse por la ciencia, despertando curiosidad sobre fenómenos como el Big Bang, la física cuántica o el origen del universo.
        </p>
        <ul>
          <li>
            <a href="https://www.youtube.com/@DateunVlog" target="_blank" rel="noreferrer">
              YouTube
            </a>
          </li>
          <li>
            <a href="https://www.instagram.com/javiersantaolalla/" target="_blank" rel="noreferrer">
              Instagram
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default App;
