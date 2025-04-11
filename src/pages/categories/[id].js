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
import FadeLoader from "react-spinners/FadeLoader"; 
import Footer from "../../../components/global/Footer.jsx";


const CategoryHeader = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    h1{
        font-size: 1.5rem;
    }
    @media screen and (max-width: 768px) {
        display: block;
    }
`;

const FilterWrapper = styled.div`
    display: flex;
    gap: 15px;
    @media screen and (max-width: 768px) {
        display: block;
        margin-left: 15px;
        margin-right: 15px;
    }
`;

const Filter = styled.div`
    display: flex;
    background-color: #18181a;
    padding: 5px 10px;
    border-radius: 5px;
    align-items: center;
    gap: 5px;
    @media screen and (max-width: 768px) {
        display: block;
        margin-bottom: 25px;
        
    }
`;


export default function CategoriesPage({
    category,subCategories,products:originalProducts
}) {
    const defaultSorting = '_id-desc';
    const defaultFilterValues = category.properties.map(p => ({name:p.name,value:'Todos'}));
    const [products,setProducts] = useState(originalProducts);
    const [filtersValues,setFilterValues] = useState(defaultFilterValues);
    const [sort,setSort] = useState(defaultSorting);
    const [loadingProducts,setLoadingProducts] = useState(false);
    const [filtersChanged,setFiltersChanged] = useState(false);


    function handleFilterChange(filterName, filterValue) {
        setFilterValues(prev => {
            return prev.map(p => ({
                name: p.name,
                value: p.name === filterName ? filterValue : p.value,
            }));
        });
        setFiltersChanged(true);
    }
    useEffect(() => {
        if (!filtersChanged) {
            return;
        }
        setLoadingProducts(true);
        const catIds = [category._id, ...(subCategories?.map(c => c._id) || [])];
        const params = new URLSearchParams;
        params.set('categories',catIds.join(','));
        params.set('sort', sort);
        filtersValues.forEach(f => {
            if (f.value !== 'Todos' )
            params.set(f.name, f.value);
        });
        const url = `/api/products?` + params.toString();
        axios.get(url).then(res => {
            setProducts(res.data);
            setLoadingProducts(false);
        })
    }, [filtersValues, sort, filtersChanged]);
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
                            <div className="md:px-10 px-2">
                                <LabelInputContainer>
                                    <Filter>
                                        <Label>Ordenar:</Label>
                                        <Select
                                            value={sort}
                                            onChange={ev => {
                                                setSort(ev.target.value);
                                                setFiltersChanged(true);
                                        }}>
                                            <option value="price-asc">primero por el precio más bajo</option>
                                            <option value="price-desc">primero por el precio más alto</option>
                                            <option value="_id-desc">los más nuevo primero</option>
                                            <option value="_id-asc">los más antiguos primero</option>
                                        </Select>
                                    </Filter>
                                </LabelInputContainer>
                            </div>
                        </FilterWrapper>
                    </CategoryHeader>
                    <br />
                    {loadingProducts && (
                        <div className="flex justify-center items-center my-10 w-full">
                            <FadeLoader
                                color="#36d7b7" 
                                speedMultiplier={1.8} 
                                height={16.5}
                                radius={8}
                                margin={7}
                            />
                        </div>
                    )}
                    {!loadingProducts && (
                        <div>
                            {products.length > 0 && (
                                <ProductsGrid>
                                    {products.map(p => (
                                        <ProductBox {...p} />
                                    ))}
                                </ProductsGrid>
                            )}
                            {products.length === 0 && (
                                <div className="flex justify-center items-center my-10 w-full">
                                    ¡Lo sentimos, no se encontraron productos!
                                </div>
                            )}
                        </div>
                    )}
                </section>
                <section className="w-full mt-1 inset-0 h-[10px]"/>
            </main> 
            <Footer />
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
