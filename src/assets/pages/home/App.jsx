import React from 'react';
import { Link } from 'react-router-dom';
import feiraImage from '../../images/frei.jpeg';
import freicasa from '../../images/freicasa.jpeg';
import freilivro from '../../images/freilivro.JPG';
import ftfrei4 from '../../images/ftfrei4.jpeg';
import frei from '../../images/frei.jpeg';
import '../App.css';

export default function Home() {
  return (

    <div className="container">




      <header className="hero">
        <h1>5ª FEIRA DE PROFISSÕES</h1>
        <div className="hero-content">
          <img src={feiraImage} alt="Foto da feira" className="feira-ft" />
          <div className="esforçovey">
            <p className='riri'>Esforço que transforma e o orgulho que permanece.</p>
            <h2 className='dia'>27 de Setembro</h2>
<h4 className='hora'>Das 9h às 14h</h4>
            <Link to="/cadastro" className="cadastro-link">Cadastre-se</Link>
          </div>
        </div>
      </header>

      <section className="descricao">
        <h3 className='de' >Feira de Profissões do Instituto Nossa Senhora de Fátima</h3>
        <div className='coco'>
        <p className='nana'>
          A Feira de Profissões do Instituto Nossa Senhora de Fátima é um evento
          que ajuda os alunos a conhecerem diferentes áreas de atuação
          profissional. Com palestras, oficinas e estandes interativos, os
          estudantes podem tirar dúvidas com profissionais, explorar suas
          vocações e refletir sobre o futuro...
        </p>
        </div>
      </section>

      <section className="fotos-passadas">
        <h2 className='de'> Feiras Passadas</h2>
        <div className="fotos-grid">
          <div>
            <img src={freicasa} alt="Feira 2024" />
            <p>2024</p>
          </div>
          <div>
            <img src={freilivro} alt="Feira 2023" />
            <p>2023</p>
          </div>
          <div>
            <img src={ftfrei4} alt="Feira 2022" />
            <p>2022</p>
          </div>
          <div>
            <img src={frei} alt="Feira 2021" />
            <p>2021</p>
          </div>
        </div>
        <div className='cccc'><h4>Clique aqui para ver mais ➝</h4></div>
      </section>

      <section className="depoimentos">
        <h2 className='de' >Depoimentos</h2>
        <div className="depoimento-card">
          <div className='depotexto'>
          <p><strong>Comunicação Visual </strong></p>
          <p><strong>Ex-aluna:</strong> Ana Gabriela</p>
             <p className=''>Foi aqui que descobri minha paixão por Design. Hoje trabalho na área!</p>
          </div>
          <div className='video'>
          <iframe
            width="300"
            height="180"
            src="https://www.youtube.com/embed/SEU_VIDEO_ID"
            title="Depoimento"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
         </div>
      </section>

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
          <p>(11) 96236-6522 - WhatsApp</p>
          <p>miriamf@cdedsp.org.br</p>
          <div className="social-icons"></div>
        </div>
      </section>
    </div>
  );
}
