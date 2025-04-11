import styled from 'styled-components';
import Item from './Item'
import {PRODUCTS,RESOURCES,COMPANY,SUPPORT} from './Menus'

const GridContainer = styled.div`
  display: grid;
  gap: 1.5rem;
  padding-left: 2rem /* 32px */;
  padding-right: 2rem /* 32px */;
  padding-top: 4rem /* 64px */;
  padding-bottom: 4rem /* 64px */;
  grid-template-columns: repeat(1, minmax(0, 1fr));

  @media (min-width: 640px) {
    padding-left: 1.25rem /* 20px */;
    padding-right: 1.25rem /* 20px */;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;


const ItemsContainer = () => {
    return(
        <GridContainer> 
            <Item Links={PRODUCTS} title="PRODUCTS"/>
            <Item Links={RESOURCES} title="RESOURCES"/>
            <Item Links={COMPANY} title="COMPANY"/>
            <Item Links={SUPPORT} title="SUPPORT"/>
        </GridContainer>
    );
};

export default ItemsContainer;