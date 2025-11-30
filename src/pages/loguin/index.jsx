import React, { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";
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

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  return (
    <Container>
      <Card>
        <Titulo>Login</Titulo>
        <Subtitulo>Acesse sua conta</Subtitulo>

        <GrupoInput>
          <Icone>
            <FaEnvelope />
          </Icone>
          <Input
            type="email"
            placeholder="Digite seu e-mail"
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
            placeholder="Digite sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </GrupoInput>

        <Botao>Entrar</Botao>

        <LinkTexto>
          Não possui conta? <a href="/cadastro">Criar conta</a>
        </LinkTexto>
      </Card>
    </Container>
  );
}
