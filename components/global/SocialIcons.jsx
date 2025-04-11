import React from "react";
import styled from "styled-components";

const DivIcons = styled.div`
    color: rgb(20 184 166); /* #14b8a6 */
`;

const Span = styled.span`
  padding: 0.5rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;

  border-radius: 9999px; /* rounded-full */
  background-color: #37415178; /* bg-gray-700 */
  margin-left: 0.375rem;  /* mx-1.5 = 6px */
  margin-right: 0.375rem;
  font-size: 1.25rem; /* text-xl = 20px */

  transition: all 300ms ease;

  &:hover {
    color: #f3f4f6b0; /* text-gray-100 */
    background-color: #1ddfc9ad; /* bg-teal-500 */
  }
`;

const SocialIcons = ({ Icons }) => {
    return (
      <DivIcons>
        {Icons.map((icon) => (
          <a
            key={icon.name}
            href={icon.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{ textDecoration: "none" }}
          >
            <Span>
              <ion-icon name={icon.name}></ion-icon>
            </Span>
          </a>
        ))}
      </DivIcons>
    );
  };
  

export default SocialIcons;