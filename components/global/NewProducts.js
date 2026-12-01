import Link from "next/link";
import ProductBox from "./NewProducts/ProductBox.js";
import ProductsGrid from "./NewProducts/ProductsGrid";

export default function NewProducts({ newProducts, title = "Lo nuevo", showAll = true }) {
    return (
        <section className="py-12 md:py-16">
            <h2 className="humo-title mb-8 md:mb-10">{title}</h2>
            <ProductsGrid>
                {newProducts?.length > 0 && newProducts.map(product => (
                    <ProductBox key={product._id} {...product} />
                ))}
            </ProductsGrid>
            {showAll && (
                <div className="mt-10 flex justify-center">
                    <Link href="/todo" className="humo-btn uppercase tracking-wider">Ver todos</Link>
                </div>
            )}
        </section>
    );
}
