import styled from 'styled-components';
import Navbar from '../../../components/global/Navbar.js';
import { mongooseConnect } from '../../../lib/mongoose.js';
import { Product } from '../../../models/Product.js';
import DarkBox from '../../../components/global/DarkBox.js';
import ProductImages from '../../../components/global/ProductImages.js';
import CartIcon from "../../../components/icons/CartIcon";
import { useContext, useState } from 'react';
import { CartContext } from '../../../components/global/CartContext.js';
import { Select } from "../../../components/ui/select";
import { Label } from "../../../components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "../../../components/ui/alert";
import { cn } from '../../../components/utils/cn';
import Footer from "../../../components/global/Footer.jsx";

// Styled Components
const ColWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  @media screen and (min-width: 768px) {
    grid-template-columns: 0.85fr 1.5fr;
  }
  gap: 40px;
  margin-top: 20px;
`;
const PriceRow = styled.div`
    display: block;
    gap: 20px;
    align-items: center;
`;

export default function ProductPage({ product }) {
    const { addProduct } = useContext(CartContext);
    const [alertVisible, setAlertVisible] = useState(false);
    const [alertMessage, setAlertMessage] = useState("s");
    // Evitar errores si no hay opciones de peso y precio
    const defaultWeight = product.weightAndPrices?.[0]?.weight || "Sin peso";
    const defaultPrice = product.weightAndPrices?.[0]?.priceUnit || 0;
    const [selectedWeight, setSelectedWeight] = useState(defaultWeight); 
    const [selectedPrice, setSelectedPrice] = useState(defaultPrice); 
    // Default al primer sabor
    const [selectedFlavor, setSelectedFlavor] = useState(product.flavors[0] || 'Sin sabor'); // Default al primer sabor
    const handleFlavorChange = (e) => {
        setSelectedFlavor(e.target.value);
    };
    // Formatear el precio
    const formattedPrice = selectedPrice.toLocaleString('es-CO');
    const handleWeightChange = (event) => {
        const weight = event.target.value;
        setSelectedWeight(weight);
        // Actualizar el precio basado en el peso seleccionado
        const selectedOption = product.weightAndPrices.find(option => option.weight === weight);
        if (selectedOption) {
            setSelectedPrice(selectedOption.priceUnit);
        } else {
            setSelectedPrice(0); // Fallback en caso de error
        }
    };
    const handleAddToCart = () => {
        // Encontrar la opción seleccionada según el peso
        const selectedOption = product.weightAndPrices.find(option => option.weight === selectedWeight);
    
        if (selectedOption) {
            // Mantener la lógica original de agregar al carrito
            addProduct(product._id, selectedWeight, selectedOption.priceUnit, selectedFlavor);
    
            // Mostrar la alerta
            setAlertMessage(`¡${product.title} ha sido añadido al carrito!`);
            setAlertVisible(true);
    
            // Asegurarse de que la alerta desaparezca después de 10 segundos
            setTimeout(() => {
                setAlertVisible(false);
            }, 3500);
        }
    };

    return (
        <>
            <Navbar />
            <section className='font-sans h-screen bg-[#000000] text-white'>
                <div className='h-[20px] bg-[#000000]' />
                <div className='mx-6 md:mx-24'>
                    {/* Contenedor de la alerta */}
                    {alertVisible && (
                        <div className="fixed top-[85px] left-1/2 -translate-x-1/2 z-50 px-4 w-full max-w-md sm:left-auto sm:right-4 sm:translate-x-0 sm:top-[95px]">
                            <Alert className="flex flex-col items-center gap-4 p-4 bg-[#000000] text-white rounded-lg shadow-lg border border-gray-500">
                                <AlertTitle className="font-bold text-center text-2xl w-full">¡Genial!</AlertTitle>
                                <AlertDescription className="text-center">
                                    {alertMessage}
                                </AlertDescription>
                            </Alert>
                        </div>
                    
                    )}

                    <ColWrapper>
                        <DarkBox>
                            <ProductImages images={product.images} />
                        </DarkBox>
                        <div>
                            <div className='text-xl font-bold mb-4'>{product.title}</div>
                            
                            <PriceRow>
                                <div className='text-2xl font-semibold text-center mb-3 sm:text-2xl mt-3 text-neutral-200'>
                                    {formattedPrice} COP
                                </div>
                            </PriceRow>
                            <div className='border-s-black mb-5 '>
                                {/* Selector para pesos */}
                                <LabelInputContainer>
                                    <Label htmlFor="weight-select" className="block mb-2">Selecciona un tamaño:</Label>
                                    <Select
                                        id="weight-select"
                                        value={selectedWeight}
                                        onChange={handleWeightChange}
                                          className="
                                                w-full
                                                h-12 sm:h-10
                                                px-3
                                                text-base sm:text-sm
                                                leading-normal
                                                rounded-md
                                                box-border
                                            "
                                    >
                                        {product.weightAndPrices?.map(option => (
                                            <option className="text-sm" key={option.weight} value={option.weight}>
                                                {option.weight}
                                            </option>
                                        )) || <option>Sin opciones disponibles</option>}
                                    </Select>
                                    <br />
                                    {/* <Label htmlFor="weight-select" className="block mb-2">Selecciona un sabor:</Label>
                                    
                                    <Select
                                        id="flavor-select"
                                        value={selectedFlavor}
                                        onChange={handleFlavorChange}
                                        className=""
                                    >
                                        {product.flavors?.map(flavor => (
                                        <option key={flavor} value={flavor}>
                                            {flavor}
                                        </option>
                                        )) || <option>Sin opciones disponibles</option>}
                                    </Select> */}
                                    <br />
                                </LabelInputContainer>
                                    
                                    
                                {/* Botón de agregar al carrito */}
                                <button
                                    onClick={handleAddToCart}
                                    className="
                                            mt-3 w-full inline-flex lg:h-14 md:h-15 sm:h-14 h-12 md:text-xl text-base animate-shimmer items-center justify-center z-40
                                            rounded-md border border-zinc-800 bg-[linear-gradient(110deg,#000103,45%,#1e2631,55%,#000103)] 
                                            bg-[length:200%_100%] px-3.5 font-normal md:font-medium text-slate-100 transition-colors focus:outline-none 
                                            focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50
                                        "
                                >
                                    + Agregar al Carrito
                                    <CartIcon className="ml-[5px] h-[16px] md:h-4 lg:h-5" />
                                </button>

                            </div>
                            
                        </div>
                        <div className='text-xl font-bold mb-0'>Descripción {product.title}</div>
                        <div className='text-md'>{product.description}</div>
                    </ColWrapper>
                    
                </div>
            </section>
            {/* It is suppose to modify description text size to change h value above */}
            <div className='h-[600px] bg-[#000000]'/>
            <Footer />
        </>
    );
}

export async function getServerSideProps(context) {
    await mongooseConnect();
    const { id } = context.query;

    // Validar si existe el producto
    const product = await Product.findById(id);
    if (!product) {
        return { notFound: true };
    }

    return {
        props: {
            product: JSON.parse(JSON.stringify(product)),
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
