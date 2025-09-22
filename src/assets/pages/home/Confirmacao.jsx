import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./cadastro.css";

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nome || !telefone) {
      alert("Preencha todos os campos!");
      return;
    }


    localStorage.setItem("nome", nome);
    localStorage.setItem("telefone", telefone);

   
    navigate("/confirmacao");
  };

  return (
    <div className="cadastro-container">
      <h2>Cadastro</h2>
      <form onSubmit={handleSubmit}>
        <label>Nome:</label>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite seu nome"
        />

        <label>Telefone:</label>
        <input
          type="tel"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          placeholder="Digite seu telefone"
        />

        <button type="submit">Cadastrar</button>
      </form>
    </div>
  );
}
