import { Category } from "../../../models/Category";
import Navbar from "../../../components/global/Navbar";
import { Product } from "../../../models/Product";
import ProductsGrid from "../../../components/global/NewProducts/ProductsGrid";
import ProductBox from "../../../components/global/NewProducts/ProductBox";

export default function CategoriasPage({category,products}) {
    return (
        <>   
            <main className="flex bg-[#0a0a0a]  justify-center flex-col">
                <Navbar />
                <section className="inset-0 md:mx-[90px] mx-[32px] md:mt-[85px] mt-8 justify-center top-0 z-10 text-white">
                    <h1 className="text-slate-400 flex md:px-10 px-5 md:text-5xl text-3xl py-5">{category.name}</h1>
                    <ProductsGrid>
                        {products.map(p => (
                            <ProductBox {...p} />
                        ))}
                    </ProductsGrid>
                </section>
                <section className="w-full mt-1 inset-0 h-[1200px]"/>
            </main> 
        </>
    );
}

export async function getServerSideProps(context) {
    const category = await Category.findById(context.query.id);
    const subCategories = await Category.find({parent:category._id});
    const catIds = [category._id, ...subCategories.map(c => c._id)];
    const products = await Product.find({category: catIds});
    return {
        props:{
            category: JSON.parse(JSON.stringify(category)),
            products: JSON.parse(JSON.stringify(products)),
        }
    };
}