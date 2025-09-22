import React, { useState } from 'react';
import '../entrar.css'; 

export default function BuscarVisitante() {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [resultados, setResultados] = useState([]);

  const visitantesSimulados = [
    { nome: 'João Silva', telefone: '11999999999', agendamento: '10:00' },
    { nome: 'Maria Souza', telefone: '11988888888', agendamento: '11:30' },
  ];

  const handleBuscar = () => {
    // Faz busca filtrando visitantes que contenham o nome ou telefone digitado
    const filtroNome = nome.trim().toLowerCase();
    const filtroTelefone = telefone.trim();

    const resultadosFiltrados = visitantesSimulados.filter((visitante) => {
      const nomeLower = visitante.nome.toLowerCase();
      const telefoneStr = visitante.telefone;

      const nomeMatch = filtroNome ? nomeLower.includes(filtroNome) : true;
      const telefoneMatch = filtroTelefone ? telefoneStr.includes(filtroTelefone) : true;

      return nomeMatch && telefoneMatch;
    });

    setResultados(resultadosFiltrados);
  };

  return (
    <div className="login-wrapper">
      <div className="login-title">5ª Feira de Profissões 2025</div>
      <div className="login-subtitle">
        27 de setembro<br />
        Das 9h às 14h<br />
        Por tempo limitado!!!
      </div>

      <form className="login-form" onSubmit={(e) => e.preventDefault()}>
        <label>Nome:</label>
        <input
          className="login-input"
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <label>Telefone:</label>
        <input
          className="login-input"
          type="text"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
        />

        <button className="login-button" onClick={handleBuscar} type="button">
          Buscar Visitante
        </button>
      </form>

      <table className="login-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>Telefone</th>
            <th>Agendamento</th>
          </tr>
        </thead>
        <tbody>
          {resultados.length > 0 ? (
            resultados.map((item, idx) => (
              <tr key={idx}>
                <td>{item.nome}</td>
                <td>{item.telefone}</td>
                <td>{item.agendamento}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">Nenhum visitante encontrado</td>
            </tr>
          )}
        </tbody>
      </table>

      <div className="footer-section">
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
          <p>(11) 96236-6522 - WhatsApp</p>
          <p>miriamf@cdedsp.org.br</p>
        </div>
      </div>

      <section style={{ textAlign: "center", padding: "20px" }}>
        <h4>INSTITUTO SOCIAL NOSSA SENHORA DE FÁTIMA</h4>
      </section>
    </div>
  );
}