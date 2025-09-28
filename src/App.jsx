import { useState, useRef, useEffect } from "react";

export default function App() {
  const [username, SetUsername] = useState("");
  const [password, SetPassword] = useState("");
  const [textArea, setTextArea] = useState("");
  const [usernameMessage, setUsernameMessage] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [descriptionMessage, setDescriptionMessage] = useState("");

  const fullNameRef = useRef();
  const specializzazioneRef = useRef();
  const yearRef = useRef();
  const formTopRef = useRef();

  useEffect(() => {
    fullNameRef.current.focus();
  }, []);

  const letters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  const symbols = "!@#$%^&*()-_=+[]{}|;:'\\\",.<>?/`~";

  const validateUsername = (value) => {
    const isValid = /^[a-zA-Z0-9]{6,}$/.test(value);
    setUsernameMessage(
      isValid
        ? "✅ Username valido"
        : "❌ Deve contenere solo caratteri alfanumerici e almeno 6 caratteri"
    );
    SetUsername(value);
  };

  const validatePassword = (value) => {
    const hasLetter = [...value].some((char) => letters.includes(char));
    const hasNumber = [...value].some((char) => numbers.includes(char));
    const hasSymbol = [...value].some((char) => symbols.includes(char));
    const isValid = value.length >= 8 && hasLetter && hasNumber && hasSymbol;

    setPasswordMessage(
      isValid
        ? "✅ Password valida"
        : "❌ Minimo 8 caratteri, 1 lettera, 1 numero e 1 simbolo"
    );
    SetPassword(value);
  };

  const validateDescription = (value) => {
    const trimmed = value.trim();
    const isValid = trimmed.length >= 100 && trimmed.length <= 1000;

    setDescriptionMessage(
      isValid
        ? "✅ Descrizione valida"
        : "❌ Tra 100 e 1000 caratteri (senza spazi iniziali/finali)"
    );
    setTextArea(value);
  };

  const handleForm = (event) => {
    event.preventDefault();

    const fullName = fullNameRef.current.value.trim();
    const specializzazione = specializzazioneRef.current.value;
    const year = parseInt(yearRef.current.value);

    if (
      !fullName ||
      !username.trim() ||
      !password.trim() ||
      !specializzazione ||
      !year ||
      !textArea.trim()
    ) {
      alert("Compila tutti i campi!");
      return;
    }

    if (isNaN(year) || year <= 0) {
      alert("Anni di esperienza deve essere un numero positivo!");
      return;
    }

    if (
      specializzazione !== "fullstack" &&
      specializzazione !== "frontend" &&
      specializzazione !== "backend"
    ) {
      alert("Seleziona una specializzazione valida!");
      return;
    }

    const formData = {
      fullName,
      username,
      password,
      specializzazione,
      year,
      textArea,
    };

    console.log("Form valido:", formData);
    alert("Form inviato con successo!");
  };

  const handleReset = () => {
    SetUsername("");
    SetPassword("");
    setTextArea("");
    setUsernameMessage("");
    setPasswordMessage("");
    setDescriptionMessage("");

    fullNameRef.current.value = "";
    specializzazioneRef.current.value = "";
    yearRef.current.value = "";
  };

  const scrollToTop = () => {
    formTopRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <h1>La mia app</h1>
      <h2>Form di inserimento dati</h2>

      <form onSubmit={handleForm} ref={formTopRef}>
        {/* Nome completo */}
        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            ref={fullNameRef}
            placeholder="Nome completo"
            aria-label="Nome completo"
          />
        </div>

        {/* Username */}
        <div className="input-group mb-1">
          <input
            type="text"
            className="form-control"
            value={username}
            onChange={(e) => validateUsername(e.target.value)}
            placeholder="Username"
            aria-label="Username"
          />
        </div>
        <small
          style={{ color: usernameMessage.startsWith("✅") ? "green" : "red" }}
        >
          {usernameMessage}
        </small>

        {/* Password */}
        <div className="input-group mb-1">
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => validatePassword(e.target.value)}
            placeholder="Password"
            aria-label="Password"
          />
        </div>
        <small
          style={{ color: passwordMessage.startsWith("✅") ? "green" : "red" }}
        >
          {passwordMessage}
        </small>

        {/* Specializzazione */}
        <div className="mb-3">
          <select
            className="form-select"
            ref={specializzazioneRef}
            aria-label="Specializzazione"
          >
            <option value="">scegli una specializzazione</option>
            <option value="fullstack">Full Stack</option>
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
          </select>
        </div>

        {/* Anni di esperienza */}
        <div className="input-group mb-3">
          <input
            type="number"
            ref={yearRef}
            className="form-control"
            placeholder="Anni di esperienza"
            aria-label="Anni di esperienza"
          />
        </div>

        {/* Breve descrizione sullo sviluppatore */}
        <div className="input-group mb-1">
          <span className="input-group-text">Breve descrizione</span>
          <textarea
            value={textArea}
            onChange={(e) => validateDescription(e.target.value)}
            className="form-control"
            aria-label="Breve descrizione sullo sviluppatore"
          ></textarea>
        </div>
        <small
          style={{
            color: descriptionMessage.startsWith("✅") ? "green" : "red",
          }}
        >
          {descriptionMessage}
        </small>

        <button type="submit" className="btn btn-primary mt-3 me-2">
          Invia
        </button>
        <button
          type="button"
          className="btn btn-secondary mt-3"
          onClick={handleReset}
        >
          Reset
        </button>
      </form>

      {/* Freccia fissa per tornare in alto */}
      <button
        type="button"
        onClick={scrollToTop}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          borderRadius: "50%",
          padding: "10px 15px",
          fontSize: "20px",
          backgroundColor: "#0d6efd",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        ↑
      </button>
    </>
  );
}
