import React, { useState } from "react";
import styled from "styled-components";
import { Alert, AlertTitle, AlertDescription } from "../ui/alert"; 
import ItemsContainer from './ItemsContainer';
import SocialIcons from './SocialIcons';
import {Icons} from './Menus'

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
  justify-content: center;
  padding: 1rem 2rem;
  width: 100%;

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: center; /* centramos los dos elementos */
    padding: 1.75rem 3rem;
    gap: 4rem; /* separación entre texto e input */
  }
`;

const Title = styled.h2`
  font-size: 1.3rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 0.8rem;

  @media (min-width: 768px) {
    margin-bottom: 0;
    text-align: right;
  }
`;


const Highlight = styled.span`
  color: #14b8a6;
`;

const InputContainer = styled.div`
  display: flex;
  flex-direction: column;  // <-- esta es la clave
  width: 100%;
  gap: 0.6rem;
  margin-top: 1rem;

  @media (min-width: 768px) {
    flex-direction: row;
    align-items: center;
    justify-content: center;
    width: auto;
    gap: 0.6rem;
    margin-top: 0;
  }
`;


const Input = styled.input`
  width: 100%;
  padding: 0.6rem;
  border-radius: 6px;
  border: none;
  color: #d1d5db;
  background-color: #27272a;
  &:focus {
    border-color: #14b8a6;
  }
  @media (min-width: 768px) {
    width: auto;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 0.6rem;
  border-radius: 6px;
  border: none;
  background-color: #00c7b7;
  color: white;
  font-weight: 600;

  @media (min-width: 768px) {
    width: auto;
  }
`;


const ItemsContainerDiv = styled.div`
  width: 100%;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
  margin-top: -55px;
  padding: 1.75rem 1rem;

  @media (min-width: 768px) {
    padding: 1.75rem 3rem;
  }
`;

const DivIcons = styled.div`
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 2.5rem; /* gap-10 = 40px */

  text-align: center;
  padding-top: 0.5rem;  /* pt-2 = 8px */
  padding-bottom: 2rem; /* pb-8 = 32px */
  color: rgb(156 163 175); /* text-gray-400 */
  font-size: 0.875rem; /* text-sm = 14px */

  @media (min-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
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
    <footer>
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

        <ItemsContainerDiv>
            <ItemsContainer />
        </ItemsContainerDiv>

        <DivIcons>
          <span>© 2025 Beast Supply. All rights reserved.</span>
          <span>Terms · Privacy Policy</span>
          <SocialIcons Icons={Icons} />
        </DivIcons>
      </FooterContainer>
    </footer>
    
  );
};

export default Footer;
