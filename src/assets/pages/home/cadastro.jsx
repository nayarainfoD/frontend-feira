import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom"; 
import Lixo from "../../images/lixo.png";
import "../cadastro.css";

export default function Cadastro() {
  const navigate = useNavigate(); 

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [telefone, setTelefone] = useState("");

  const handleCadastrar = (e) => {
    e.preventDefault();

 


    navigate("/qrcode", { state: { email, telefone } });
  };

  return (
    <div className="tristeza">
      <form onSubmit={handleCadastrar}>
        <h1>Cadastre-se</h1>

        <input 
          name="email" 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required
        />

        <input 
          name="senha" 
          type="password" 
          placeholder="Senha" 
          value={senha} 
          onChange={(e) => setSenha(e.target.value)} 
          required
        />

        <input 
          name="telefone" 
          type="number" 
          placeholder="Telefone" 
          value={telefone} 
          onChange={(e) => setTelefone(e.target.value)} 
          required
        />

        <button type="submit">
          Cadastrar
        </button>

        <div className="auth-links">
          <Link to="/criar-conta" style={{ fontSize: '14px' }}>Criar conta</Link>
          <Link to="/esqueci-senha" style={{ fontSize: '14px' }}>Esqueceu a senha?</Link>
        </div>
      </form>

      <section className="footer-section">
        <div className="footer-card">
          <h3>Localização</h3>
          <p>Instituto Social Nossa Senhora de Fátima</p>
          <p>Av. Cel. Octaviano de Freitas Costa, 863</p>
          <p>Vila Ré - São Paulo - SP</p>
          <p>04773-000</p>
        </div>

        <div className="footer-card">
          <h3>Contato</h3>
          <p>(11) 2958-5037 - secretaria</p>
          <p>(11) 96236-6522 - secretarias via WhatsApp</p>
          <p>@cdedsp_arcoverde</p>
          <p>miriamf@cdedsp.org.br</p>
          <p>CEDEPSP Ave Maria</p>
        </div>
      </section>

      <section style={{ textAlign: "center", padding: "20px" }}>
        <h4>INSTITUTO SOCIAL NOSSA SENHORA DE FÁTIMA</h4>
      </section>
    </div>
  );
}
