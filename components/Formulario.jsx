import React, { useState } from 'react';
import { FormContainer, SectionTitle, Input, ErrorText, Button } from '../styles/globalStyles';

export default function Formulario() {
  // ===== Estados (sem alteração) =====
  const [nomeCompleto, setNomeCompleto] = useState('');
  const [nomeCompletoError, setNomeCompletoError] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [dataNascimentoError, setDataNascimentoError] = useState('');
  const [cpf, setCpf] = useState('');
  const [cpfError, setCpfError] = useState('');
  const [telefoneFixo, setTelefoneFixo] = useState('');
  const [telefoneFixoError, setTelefoneFixoError] = useState('');
  const [celular, setCelular] = useState('');
  const [celularError, setCelularError] = useState('');
  const [nomePai, setNomePai] = useState('');
  const [nomePaiError, setNomePaiError] = useState('');
  const [nomeMae, setNomeMae] = useState('');
  const [nomeMaeError, setNomeMaeError] = useState('');
  const [cep, setCep] = useState('');
  const [cepError, setCepError] = useState('');
  const [endereco, setEndereco] = useState('');
  const [numero, setNumero] = useState('');
  const [complemento, setComplemento] = useState('');
  const [cidade, setCidade] = useState('');
  const [estado, setEstado] = useState('');
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [senha, setSenha] = useState('');
  const [senhaError, setSenhaError] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [confirmarSenhaError, setConfirmarSenhaError] = useState('');

  // ===== Validações (sem alteração) =====
  const validarNome = valor => {
    if (!valor.trim()) return 'Nome não pode ser vazio';
    if (valor.trim().split(' ').length < 2) return 'Digite nome e sobrenome';
    return '';
  };

  const calcularIdade = data => {
    const partes = data.split('/');
    if (partes.length !== 3) return null;
    const [dia, mes, ano] = partes.map(Number);
    const nascimento = new Date(ano, mes - 1, dia);
    if (isNaN(nascimento)) return null;
    const hoje = new Date();
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const m = hoje.getMonth() - nascimento.getMonth();
    if (m < 0 || (m === 0 && hoje.getDate() < nascimento.getDate())) idade--;
    return idade;
  };

  const validarDataNascimento = valor => {
    const regex = /^\d{2}\/\d{2}\/\d{4}$/;
    if (!regex.test(valor)) return 'Use DD/MM/AAAA';
    const idade = calcularIdade(valor);
    if (idade === null) return 'Data inválida';
    if (idade < 0 || idade > 120) return 'Idade inválida';
    return '';
  };

  const validarCPF = valor => {
    const cpfLimpo = valor.replace(/\D/g, '');
    if (cpfLimpo.length !== 11) return 'CPF deve ter 11 dígitos';
    return '';
  };

  const validarTelefoneFixo = valor => !valor.trim() ? '' : !/^\(\d{2}\)\s\d{4}-\d{4}$/.test(valor) ? 'Formato: (11) 2345-6789' : '';
  const validarCelular = valor => !valor.trim() ? 'Campo obrigatório' : !/^\(\d{2}\)\s9\d{4}-\d{4}$/.test(valor) ? 'Formato: (11) 91234-5678' : '';
  const validarCEP = valor => !valor.trim() ? 'Campo obrigatório' : !/^\d{5}-\d{3}$/.test(valor) ? 'Formato: 12345-678' : '';
  const validarEmail = valor => !valor.trim() ? 'Campo obrigatório' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor) ? 'Email inválido' : '';
  const validarSenha = valor => !valor.trim() ? 'Campo obrigatório' : valor.length < 8 ? 'Senha deve ter 8 caracteres' : '';
  const validarConfirmarSenha = valor => !valor.trim() ? 'Campo obrigatório' : valor !== senha ? 'Senhas não conferem' : '';

  // ===== Nova função de validação no submit =====
  const handleSubmit = (event) => {
    event.preventDefault();

    // Validações de todos os campos
    const nomeError = validarNome(nomeCompleto);
    const dataNascimentoError = validarDataNascimento(dataNascimento);
    const cpfError = validarCPF(cpf);
    const celularError = validarCelular(celular);
    const cepError = validarCEP(cep);
    const emailError = validarEmail(email);
    const senhaError = validarSenha(senha);
    const confirmarSenhaError = validarConfirmarSenha(confirmarSenha);
    
    // Validações condicionais
    const nomePaiError = calcularIdade(dataNascimento) < 18 && !nomePai.trim() ? 'Obrigatório para menores de 18 anos' : '';
    const nomeMaeError = calcularIdade(dataNascimento) < 18 && !nomeMae.trim() ? 'Obrigatório para menores de 18 anos' : '';

    // Define os estados de erro
    setNomeCompletoError(nomeError);
    setDataNascimentoError(dataNascimentoError);
    setCpfError(cpfError);
    setCelularError(celularError);
    setCepError(cepError);
    setEmailError(emailError);
    setSenhaError(senhaError);
    setConfirmarSenhaError(confirmarSenhaError);
    setNomePaiError(nomePaiError);
    setNomeMaeError(nomeMaeError);

    // Verifica se há algum erro
    if (
      !nomeError &&
      !dataNascimentoError &&
      !cpfError &&
      !celularError &&
      !cepError &&
      !emailError &&
      !senhaError &&
      !confirmarSenhaError &&
      !nomePaiError &&
      !nomeMaeError
    ) {
      // Se tudo estiver OK, o formulário pode ser enviado
      alert('Formulário enviado com sucesso!');
      // Aqui você faria o envio para um backend ou outra lógica
    } else {
      // Se houver erros, exibe o alerta
      alert('Por favor, corrija os erros do formulário.');
    }
  };

  // ===== Render (com alteração na tag FormContainer) =====
  return (
    <FormContainer onSubmit={handleSubmit}> {/* Adicione a propriedade onSubmit */}
      <SectionTitle>Informações Pessoais</SectionTitle>
      <Input placeholder="Nome Completo" value={nomeCompleto} onChange={e => { setNomeCompleto(e.target.value); setNomeCompletoError(validarNome(e.target.value)); }} error={!!nomeCompletoError}/>
      {nomeCompletoError && <ErrorText>{nomeCompletoError}</ErrorText>}

      <Input placeholder="Data Nascimento (DD/MM/AAAA)" value={dataNascimento} onChange={e => { setDataNascimento(e.target.value); setDataNascimentoError(validarDataNascimento(e.target.value)); }} error={!!dataNascimentoError}/>
      {dataNascimentoError && <ErrorText>{dataNascimentoError}</ErrorText>}

      <Input placeholder="CPF" value={cpf} onChange={e => { setCpf(e.target.value); setCpfError(validarCPF(e.target.value)); }} error={!!cpfError}/>
      {cpfError && <ErrorText>{cpfError}</ErrorText>}

      <Input placeholder="Telefone Fixo (11) 2345-6789" value={telefoneFixo} onChange={e => { setTelefoneFixo(e.target.value); setTelefoneFixoError(validarTelefoneFixo(e.target.value)); }} error={!!telefoneFixoError}/>
      {telefoneFixoError && <ErrorText>{telefoneFixoError}</ErrorText>}

      <Input placeholder="Celular (11) 91234-5678" value={celular} onChange={e => { setCelular(e.target.value); setCelularError(validarCelular(e.target.value)); }} error={!!celularError}/>
      {celularError && <ErrorText>{celularError}</ErrorText>}

      {calcularIdade(dataNascimento)<18 && (
        <>
          <SectionTitle>Informações Complementares</SectionTitle>
          <Input placeholder="Nome do Pai" value={nomePai} onChange={e => { setNomePai(e.target.value); setNomePaiError(!e.target.value.trim() ? 'Obrigatório para menores de 18 anos' : ''); }} error={!!nomePaiError}/>
          {nomePaiError && <ErrorText>{nomePaiError}</ErrorText>}

          <Input placeholder="Nome da Mãe" value={nomeMae} onChange={e => { setNomeMae(e.target.value); setNomeMaeError(!e.target.value.trim() ? 'Obrigatório para menores de 18 anos' : ''); }} error={!!nomeMaeError}/>
          {nomeMaeError && <ErrorText>{nomeMaeError}</ErrorText>}
        </>
      )}

      <SectionTitle>Endereço</SectionTitle>
      <Input placeholder="CEP" value={cep} onChange={e => { setCep(e.target.value); setCepError(validarCEP(e.target.value)); }} error={!!cepError}/>
      {cepError && <ErrorText>{cepError}</ErrorText>}
      <Input placeholder="Endereço" value={endereco} onChange={e => setEndereco(e.target.value)} />
      <Input placeholder="Número" value={numero} onChange={e => setNumero(e.target.value)} />
      <Input placeholder="Complemento" value={complemento} onChange={e => setComplemento(e.target.value)} />
      <Input placeholder="Cidade" value={cidade} onChange={e => setCidade(e.target.value)} />
      <Input placeholder="Estado" value={estado} onChange={e => setEstado(e.target.value)} />

      <SectionTitle>Informações da Conta</SectionTitle>
      <Input placeholder="Email" value={email} onChange={e => { setEmail(e.target.value); setEmailError(validarEmail(e.target.value)); }} error={!!emailError}/>
      {emailError && <ErrorText>{emailError}</ErrorText>}

      <Input type="password" placeholder="Senha" value={senha} onChange={e => { setSenha(e.target.value); setSenhaError(validarSenha(e.target.value)); }} error={!!senhaError}/>
      {senhaError && <ErrorText>{senhaError}</ErrorText>}

      <Input type="password" placeholder="Confirmar Senha" value={confirmarSenha} onChange={e => { setConfirmarSenha(e.target.value); setConfirmarSenhaError(validarConfirmarSenha(e.target.value)); }} error={!!confirmarSenhaError}/>
      {confirmarSenhaError && <ErrorText>{confirmarSenhaError}</ErrorText>}

      <Button type="submit">Enviar</Button>
    </FormContainer>
  );
}