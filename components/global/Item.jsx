import { Link } from 'lucide-react';
import React from 'react';
import styled from 'styled-components';

const Title = styled.h1`
    margin-bottom: 0.25rem;
    font-weight: 600;
`;

const Alink = styled.a`
  --tw-text-opacity: 1;
  color: rgb(156 163 175 / var(--tw-text-opacity)); /* gris base */
  transition: all 300ms ease;
  animation-duration: 300ms;
  font-size: 0.875rem /* 14px */;
  line-height: 1.25rem /* 20px */;
  cursor: pointer;
  line-height: 1.5rem /* 24px */;
  &:hover {
    color: rgb(56 178 172 / var(--tw-text-opacity)); /* #38b2ac - teal-400 */
  }
`;

const Item = ({Links, title}) => {
    return(
        <ul>
            <Title >{title}</Title>
            {
                Links.map((Link) => (
                    <li key={Link.name}>
                        <Alink className='leading-6' href={Link.link}>{Link.name}</Alink>
                    </li>
                ))
            }
        </ul>
    );
};

export default Item;