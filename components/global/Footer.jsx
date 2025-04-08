import React, { useState } from "react";
import styled from "styled-components";
import { Alert, AlertTitle, AlertDescription } from "../ui/alert"; 

const FooterContainer = styled.footer`
  border-top: 2px solid #3f3f46;
  background-color: black;
  color: white;
  width: 100%;
`;

const FooterContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 1.75rem 1rem;
  background-color: black;

  @media (min-width: 768px) {
    flex-direction: row;
    padding: 1.75rem 3rem;
    margin-left: 125px;
  }
`;

const Title = styled.h1`
  font-size: 1.875rem;
  font-weight: 600;
  line-height: normal;
  margin-bottom: 1.5rem;

  @media (min-width: 1024px) {
    font-size: 2.25rem;
  }

  @media (min-width: 768px) {
    margin-bottom: 0;
    width: 40%;
  }
`;

const Highlight = styled.span`
  color: #14b8a6;
`;

const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;

  @media (min-width: 640px) {
    flex-direction: row;
    align-items: center;
  }
`;

const Input = styled.input`
  color: #d1d5db;
  background-color: #27272a;
  width: 100%;
  padding: 0.625rem;
  border-radius: 0.375rem;
  outline: none;
  margin-bottom: 1rem;
  border: 1px solid transparent;
  
  &:focus {
    border-color: #14b8a6;
  }

  @media (min-width: 640px) {
    width: 18rem;
    margin-right: 1.25rem;
    margin-bottom: 0;
  }
`;

const Button = styled.button`
  background-color: #14b8a6;
  color: white;
  padding: 0.625rem 1.25rem;
  border-radius: 0.375rem;
  cursor: pointer;
  width: 100%;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #0d9488;
  }

  @media (min-width: 768px) {
    width: auto;
  }
`;

const Footer = () => {
  const [userNumber, setUserNumber] = useState("");
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");

  const handleInputChange = (e) => {
    const value = e.target.value.replace(/\D/g, ""); // Permitir solo números
    if (value.length <= 10) {
      setUserNumber(value);
    }
  };

  const goToWhatsapp = () => {
    if (userNumber.length < 10) {
      setAlertMessage("El número debe tener 10 dígitos.");
      setAlertVisible(true);
      setTimeout(() => setAlertVisible(false), 3000);
      return;
    }
    
    const message = `Hola, mi número es ${userNumber} y quiero recibir promociones y descuentos del club VIP.`;
    const whatsappURL = `https://wa.me/3023639624?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, "_blank");
  };

  return (
    <FooterContainer>
      {alertVisible && (
        <div className="fixed top-[85px] left-1/2 -translate-x-1/2 z-50 px-4 w-full max-w-md sm:left-auto sm:right-4 sm:translate-x-0 sm:top-[95px]">
          <Alert className="flex flex-col items-center gap-4 p-4 bg-[#000000] text-white rounded-lg shadow-lg border border-gray-500">
            <AlertTitle className="font-bold text-center text-2xl w-full">¡Atención!</AlertTitle>
            <AlertDescription className="text-center">{alertMessage}</AlertDescription>
          </Alert>
        </div>
      )}
      <FooterContent>
        <Title>
          <Highlight>Regístrate</Highlight> y disfruta de las promociones VIP
        </Title>
        <InputContainer>
          <Input
            type="text"
            placeholder="Ingresa celular"
            value={userNumber}
            onChange={handleInputChange}
            maxLength="10"
          />
          <Button onClick={goToWhatsapp}>Accede al club VIP</Button>
        </InputContainer>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;
