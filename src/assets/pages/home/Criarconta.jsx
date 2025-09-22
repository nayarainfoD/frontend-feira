import React from 'react';
import '../criarconta.css';
import { useNavigate } from 'react-router-dom';

export default function CadastroCompleto() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    

    navigate('/entrar'); 
  };

  return (
    <>
      <div className="cabecalho-feira">
        <div className="centro-topo">
          <h2>5ª Feira de Profissões 2025</h2>
          <div className="data-evento">
            <strong>27 de setembro</strong>
            <div className="subinfo">
              Das 9h às 14h <span>Por tempo limitado!!!</span>
            </div>
          </div>
        </div>
      </div>

      <div className="cadastro-container">
        <h2 className='xer'>CADASTRE-SE</h2>

        <form className="formulario" onSubmit={handleSubmit}>
       
          <label>Nome:</label>
          <input type="text" name="nome" placeholder="Seu nome completo" />

          <label>Email ou número de tel.:</label>
          <input type="email" name="email" placeholder="ex: nome@email.com" />

          <label>Escolaridade:</label>
          <div className="radio-group">
            <label><input type="radio" name="escolaridade" value="Nenhuma" /> Nenhuma</label>
            <label><input type="radio" name="escolaridade" value="Ensino Médio" /> Ensino Médio</label>
            <label><input type="radio" name="escolaridade" value="Ensino Fundamental" /> Ensino Fundamental</label>
            <label><input type="radio" name="escolaridade" value="Ensino Superior" /> Ensino Superior</label>
          </div>

          <input type="text" name="data" placeholder="Previsão de chegada à feira" />
          <input type="text" name="cpf" placeholder="CPF" />
          <input type="text" name="comentario" placeholder="Como ficou sabendo da Feira?" />

          <label>Já foi aluno do Frei?</label>
          <div className="radio-group">
            <label><input type="radio" name="aluno" value="Sim" /> Sim</label>
            <label><input type="radio" name="aluno" value="Não" /> Não</label>
          </div>

          <button type="submit" className="btn-entrar">Entrar</button>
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
    </>
  );
}
