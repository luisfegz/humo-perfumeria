import React from "react";
import styled from "styled-components";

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
  return (
    <FooterContainer>
      <FooterContent>
        <Title>
          <Highlight>Free</Highlight> until you're ready to launch
        </Title>
        <InputContainer>
          <Input type="text" placeholder="Enter Your ph.no" />
          <Button>Request Code</Button>
        </InputContainer>
      </FooterContent>
    </FooterContainer>
  );
};

export default Footer;
