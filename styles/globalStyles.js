import styled, { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  }

  body {
    background-color: #f0f2f5;
    color: #333;
  }
`;

export const FormContainer = styled.form`
  max-width: 700px;
  margin: 50px auto;
  padding: 30px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  gap: 20px;
  overflow-y: auto;
  max-height: 90vh;
`;

export const SectionTitle = styled.h2`
  font-size: 20px;
  font-weight: bold;
  color: #007bff;
  margin-bottom: 10px;
`;

export const Input = styled.input`
  padding: 12px;
  border-radius: 8px;
  border: 1.5px solid ${props => props.error ? 'red' : '#ccc'};
  font-size: 16px;
  width: 100%;
  transition: border 0.3s;

  &:focus {
    border-color: #007bff;
    outline: none;
  }
`;

export const ErrorText = styled.span`
  color: red;
  font-size: 14px;
`;

export const Button = styled.button`
  padding: 12px 20px;
  background-color: #007bff;
  color: #fff;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  margin-top: 10px;
  transition: background 0.3s;

  &:hover {
    background-color: #0056b3;
  }
`;
