import React from "react";
import { useLocation } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";

export default function QrCodePage() {
  const location = useLocation();
  const { nome, telefone } = location.state || {}; // recebe dados do cadastro

  if (!nome || !telefone) {
    return <h2>Dados não encontrados! Volte ao cadastro.</h2>;
  }

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>QR Code do Visitante</h1>
      <p><strong>Nome:</strong> {nome}</p>
      <p><strong>Telefone:</strong> {telefone}</p>
      <QRCodeCanvas 
        value={`Nome: ${nome} - Telefone: ${telefone}`}
        size={200}
        bgColor="#ffffff"
        fgColor="#000000"
        level="H"
      />
    </div>
  );
}
