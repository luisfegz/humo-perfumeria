import { Category } from "../../../models/Category";
import Navbar from "../../../components/global/Navbar";
import { Product } from "../../../models/Product";
import ProductsGrid from "../../../components/global/NewProducts/ProductsGrid";
import ProductBox from "../../../components/global/NewProducts/ProductBox";
import { cn } from '../../../components/utils/cn';
import { Select } from "../../../components/ui/select";
import { Label } from "../../../components/ui/label";
import styled from "styled-components";
import { useEffect, useState } from "react";
import axios from "axios";

const CategoryHeader = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    h1{
        font-size: 1.5rem;
    }
`;

const FilterWrapper = styled.div`
    display: flex;
    gap: 15px;
`;

const Filter = styled.div`
    display: flex;
    background-color: #191b1a;
    padding: 5px 10px;
    border-radius: 5px;
    align-items: center;
    gap: 5px;
`;


export default function CategoriesPage({
    category,subCategories,products:originalProducts
}) {
    const [products,setProducts] = useState(originalProducts);
    const [filtersValues,setFilterValues] = useState(
        category.properties.map(p => ({name:p.name,value:'Todos'}))
    );
    function handleFilterChange(filterName, filterValue) {
        setFilterValues(prev => {
            return prev.map(p => ({
                name: p.name,
                value: p.name === filterName ? filterValue : p.value,
            }));
        });
    }
    useEffect(() => {
        const catIds = [category._id, ...(subCategories?.map(c => c._id) || [])];
        const params = new URLSearchParams;
        params.set('categories',catIds.join(','))
        filtersValues.forEach(f => {
            if (f.value !== 'Todos' )
            params.set(f.name, f.value);
        });
        const url = `/api/products?` + params.toString();
        axios.get(url).then(res => {
            setProducts(res.data);
        })
    }, [filtersValues]);
    return (
        <>   
            <main className="flex bg-[#0a0a0a]  justify-center flex-col">
                <Navbar />
                <section className="inset-0 lg:mx-[120px] md:mx-[50px] mx-0 md:mt-[85px] mt-8 justify-center top-0 z-10 text-white">
                    <CategoryHeader>
                        <h1 className="text-slate-300 flex md:px-10 px-5 md:text-5xl text-3xl py-5">{category.name}</h1>
                        <FilterWrapper>
                            {category.properties.map(prop => (
                                <div className="md:px-10 px-2">
                                    <LabelInputContainer>
                                        <Filter key={prop.name}>
                                            <Label>
                                                {prop.name}:
                                            </Label>
                                            <Select
                                                onChange={ev => handleFilterChange(prop.name, ev.target.value )} 
                                                value={filtersValues.find(f => f.name === prop.name).value}>
                                                <option value="Todos">Todos</option>
                                                {prop.values.map(val => (
                                                    <option key={val} value={val}>{val}</option>
                                                ))}
                                            </Select>
                                        </Filter>
                                    </LabelInputContainer>
                                </div>
                            ))}
                        </FilterWrapper>
                    </CategoryHeader>
                    <br />
                    <div>
                    <ProductsGrid>
                        {products.map(p => (
                            <ProductBox {...p} />
                        ))}
                    </ProductsGrid>
                    </div>
                   
                </section>
                <section className="w-full mt-1 inset-0 h-[1000px]"/>
            </main> 
        </>
    );
}

export async function getServerSideProps(context) {
    const category = await Category.findById(context.query.id);
    const subCategories = await Category.find({parent:category._id});
    const catIds = [category._id, ...subCategories.map(c => c._id)];
    const products = await Product.find({category: catIds});
    console.log(category);
    return {
        props:{
            category: JSON.parse(JSON.stringify(category)),
            subCategories: JSON.parse(JSON.stringify(subCategories)),
            products: JSON.parse(JSON.stringify(products)),
        }
    };
}


const LabelInputContainer = ({ children, className }) => {
  return (
    <div className={cn("flex flex-col space-y-2 w-full", className)}>
      {children}
    </div>
  );
};
