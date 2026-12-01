import styled from "styled-components";

// Tabla del carrito (tema claro HUMO)
const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  th{
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #8a6d2f;
    font-weight: 600;
    font-size: .7rem;
    text-align: center;
    padding-bottom: 6px;
  }
  td{
    border-top: 1px solid #ece6d8;
    color: #232323;
    font-weight: 500;
    font-size: .75rem;
    text-align: center;
    padding: 10px 2px;
  }
`;

export default function Table(props) {
  return <StyledTable {...props} />
}
