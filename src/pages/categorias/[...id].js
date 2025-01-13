import { Category } from "../../../models/Category";
import Navbar from "../../../components/global/Navbar";

export default function CategoriasPage() {
    return (
        <>   
            <main className="flex bg-[#0a0a0a]  justify-center flex-col">
                <Navbar />
                <section className="inset-0 justify-center top-0 z-10 text-white">
                    <h1>Cat name</h1>
                </section>
            </main> 
        </>
    );
}

export async function getServerSideProps() {
    const category = Category.findById(context.query.id);
    return {
        props:{

        }
    };
}