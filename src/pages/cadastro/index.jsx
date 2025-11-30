import React, { useState } from "react";
import { FaEnvelope, FaLock, FaUser } from "react-icons/fa";
import {
  Container,
  Card,
  Titulo,
  Subtitulo,
  GrupoInput,
  Icone,
  Input,
  Botao,
  LinkTexto,
} from "./style";

export default function Cadastro() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  return (
    <Container>
      <Card>
        <Titulo>Criar Conta</Titulo>
        <Subtitulo>Cadastre-se para começar</Subtitulo>

        <GrupoInput>
          <Icone>
            <FaUser />
          </Icone>
          <Input
            type="text"
            placeholder="Seu nome completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </GrupoInput>

        <GrupoInput>
          <Icone>
            <FaEnvelope />
          </Icone>
          <Input
            type="email"
            placeholder="Seu melhor e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </GrupoInput>

        <GrupoInput>
          <Icone>
            <FaLock />
          </Icone>
          <Input
            type="password"
            placeholder="Crie uma senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </GrupoInput>

        <Botao>Cadastrar</Botao>

        <LinkTexto>
          Já possui conta? <a href="/">Entrar</a>
        </LinkTexto>
      </Card>
    </Container>
  );
}
