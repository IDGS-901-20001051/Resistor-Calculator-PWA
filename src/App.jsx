import { useState } from "react";
import "./App.css";

const colorValues = {
  Negro: { valor: 0, mult: 1, color: "#000000" },
  Café: { tol: 1, valor: 1, mult: 10, color: "#6F4E37" },
  Rojo: { valor: 2, mult: 100, tol: 2, color: "#FF0000" },
  Naranja: { valor: 3, mult: 1000, color: "#FFA500" },
  Amarillo: { valor: 4, mult: 10000, color: "#FFFF00" },
  Verde: { tol: 0.5, valor: 5, mult: 100000, color: "#00FF00" },
  Azul: { tol: 0.25, valor: 6, mult: 1000000, color: "#0000FF" },
  Violeta: { tol: 0.1, valor: 7, mult: 10000000, color: "#8A2BE2" },
  Gris: { tol: 0.05, valor: 8, mult: 100000000, color: "#808080" },
  Blanco: { valor: 9, mult: 1000000000, color: "#FFFFFF" },
  Dorado: { tol: 5, mult: 0.1, color: "#FFD700" },
  Plateado: { tol: 10, mult: 0.01, color: "#C0C0C0" },
};

const colors = Object.keys(colorValues);

function App() {
  const [b1, setB1] = useState("");
  const [b2, setB2] = useState("");
  const [b3, setB3] = useState("");
  const [b4, setB4] = useState("");
  const [resultado, setResultado] = useState("");

  const calcular = () => {
    if (!b1 || !b2 || !b3 || !b4) {
      setResultado("Selecciona las 4 bandas");
      return;
    }

    const valor1 = colorValues[b1].valor;
    const valor2 = colorValues[b2].valor;
    const mult = colorValues[b3].mult;
    const tol = colorValues[b4].tol ?? 0;

    const resistencia = (valor1 * 10 + valor2) * mult;

    let resistenciaStr;
    if (resistencia >= 1_000_000) {
      resistenciaStr = (resistencia / 1_000_000).toFixed(2) + " M";
    } else if (resistencia >= 1_000) {
      resistenciaStr = (resistencia / 1_000).toFixed(2) + " k";
    } else {
      resistenciaStr = resistencia.toFixed(2);
    }

    setResultado(`${resistenciaStr}Ω ±${tol.toFixed(2)}%`);
  };

  return (
    <div className="app-container">
      <h1>Calculadora de Resistencias</h1>

      <img src="/resistor.png" alt="Resistor" className="resistor-img" />

      <div className="color-table">
        <h3>Tabla de Colores</h3>
        <table>
          <thead>
            <tr>
              <th>Color</th>
              <th>1ra Banda</th>
              <th>2da Banda</th>
              <th>Multiplicador</th>
              <th>Tolerancia</th>
            </tr>
          </thead>
          <tbody>
            {colors.map((c) => (
              <tr key={c}>
                <td
                  className="color-name"
                  style={{
                    backgroundColor: colorValues[c].color,
                    color:
                      c === "Negro" || c === "Azul" || c === "Violeta"
                        ? "white"
                        : "black",
                  }}
                >
                  {c}
                </td>
                <td>{colorValues[c].valor ?? "-"}</td>
                <td>{colorValues[c].valor ?? "-"}</td>
                <td>{colorValues[c].mult ? "x" + colorValues[c].mult : "-"}</td>
                <td>{colorValues[c].tol ? colorValues[c].tol + "%" : "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="selector-container">
        <h3>Selecciona los colores</h3>

        <div className="bandas">
          <div>
            <label>1ra Banda:</label>
            <select
              value={b1}
              onChange={(e) => setB1(e.target.value)}
              style={{
                backgroundColor: b1
                  ? colorValues[b1].color
                  : "var(--color-input-bg)",
                color:
                  b1 === "Negro" || b1 === "Azul" || b1 === "Violeta"
                    ? "white"
                    : "black",
              }}
            >
              <option value="">--</option>
              {colors.map((c) => (
                <option
                  key={c}
                  style={{
                    backgroundColor: colorValues[c].color,
                    color:
                      c === "Negro" || c === "Azul" || c === "Violeta"
                        ? "white"
                        : "black",
                  }}
                >
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>2da Banda:</label>
            <select
              value={b2}
              onChange={(e) => setB2(e.target.value)}
              style={{
                backgroundColor: b2
                  ? colorValues[b2].color
                  : "var(--color-input-bg)",
                color:
                  b2 === "Negro" || b2 === "Azul" || b2 === "Violeta"
                    ? "white"
                    : "black",
              }}
            >
              <option value="">--</option>
              {colors.map((c) => (
                <option
                  key={c}
                  style={{
                    backgroundColor: colorValues[c].color,
                    color:
                      c === "Negro" || c === "Azul" || c === "Violeta"
                        ? "white"
                        : "black",
                  }}
                >
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Multiplicador:</label>
            <select
              value={b3}
              onChange={(e) => setB3(e.target.value)}
              style={{
                backgroundColor: b3
                  ? colorValues[b3].color
                  : "var(--color-input-bg)",
                color:
                  b3 === "Negro" || b3 === "Azul" || b3 === "Violeta"
                    ? "white"
                    : "black",
              }}
            >
              <option value="">--</option>
              {colors.map((c) => (
                <option
                  key={c}
                  style={{
                    backgroundColor: colorValues[c].color,
                    color:
                      c === "Negro" || c === "Azul" || c === "Violeta"
                        ? "white"
                        : "black",
                  }}
                >
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>Tolerancia:</label>
            <select
              value={b4}
              onChange={(e) => setB4(e.target.value)}
              style={{
                backgroundColor: b4
                  ? colorValues[b4].color
                  : "var(--color-input-bg)",
                color:
                  b4 === "Negro" || b4 === "Azul" || b4 === "Violeta"
                    ? "white"
                    : "black",
              }}
            >
              <option value="">--</option>
              {colors.map((c) => (
                <option
                  key={c}
                  style={{
                    backgroundColor: colorValues[c].color,
                    color:
                      c === "Negro" || c === "Azul" || c === "Violeta"
                        ? "white"
                        : "black",
                  }}
                >
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <button onClick={calcular}>Calcular</button>

        <h2 className="resultado">{resultado}</h2>
      </div>
    </div>
  );
}

export default App;
