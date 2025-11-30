import styled from "styled-components";

export const Container = styled.div`
  width: 100%;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #0b0f23, #10172a);
  font-family: "Poppins", sans-serif;
  padding: 20px;
`;

export const Card = styled.div`
  width: 420px;
  background: #ffffff0f;
  border: 1px solid #ffffff25;
  padding: 35px;
  border-radius: 18px;
  backdrop-filter: blur(16px);
  box-shadow: 0 8px 25px #00000060;
`;

export const Titulo = styled.h1`
  text-align: center;
  color: #53a7ff;
  font-size: 28px;
  margin-bottom: 10px;
`;

export const Subtitulo = styled.p`
  text-align: center;
  color: #c9d3e0;
  margin-bottom: 30px;
`;

export const GrupoInput = styled.div`
  display: flex;
  align-items: center;
  background: #0f1528;
  padding: 12px;
  border-radius: 10px;
  margin-bottom: 18px;
  border: 1px solid #ffffff20;
`;

export const Icone = styled.div`
  font-size: 18px;
  color: #53a7ff;
  margin-right: 10px;
`;

export const Input = styled.input`
  flex: 1;
  background: transparent !important;
  border: none;
  outline: none;
  color: #e9eef6;
  font-size: 15px;

  &::placeholder {
    color: #adbac9;
  }
`;

export const Botao = styled.button`
  width: 100%;
  background: #2563eb;
  border: none;
  padding: 13px;
  color: white;
  border-radius: 10px;
  cursor: pointer;
  margin-top: 10px;
  font-size: 16px;
  transition: 0.2s;

  &:hover {
    background: #1d4ed8;
  }
`;

export const LinkTexto = styled.p`
  text-align: center;
  margin-top: 20px;
  color: #e9eef6;

  a {
    color: #53a7ff;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;
