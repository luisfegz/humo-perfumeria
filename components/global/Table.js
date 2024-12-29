import styled from "styled-components";

const StyledTable = styled.table`
  width: 100%;
  th{
    text-transform: uppercase;
    color: #ccc;
    font-weight: 600;
    font-size: .7rem;
    text-align: center;
  }
  td{
    border-top: 0.1px solid rgba(90,90,90,0.9);
    color: #ccc;
    font-weight: 600;
    font-size: .7rem;
    text-align: center;
  }
`;

export default function Table(props) {
  return <StyledTable {...props} />
}