import React, { useContext, useEffect, useState } from 'react'
import Navbar from '../../components/global/Navbar'
import WhatsAppIcon from '../../components/icons/WhatsAppIcon'
import { Label } from "../../components/ui/label";
import { Input } from "../../components/ui/input";
import { Select } from "../../components/ui/select";
import { cn } from '../../components/utils/cn';
import { CartContext } from '../../components/global/CartContext';
import CartIcon from '../../components/icons/CartIcon';
import axios from 'axios';
import Table from '../../components/global/Table.js'
import styled from "styled-components";
import ClipLoader from "react-spinners/ClipLoader"; // Importar el spinner
import Footer from '../../components/global/Footer';

const ProductImageBox = styled.div`
  width: 70px;
  height: 100px;
  padding: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 10px;
  img {
    max-width: 60px;
    max-height: 60px;
  }
  @media screen and (min-width: 768px) {
    padding: 10px;
    width: 100px;
    height: 100px;
    img {
      max-width: 80px;
      max-height: 80px;
    }
  }
`;

const QuantityLabel = styled.span`
  padding: 0 3px;
`;
  
export default function CartPage() {
  const { cartProducts, removeProduct, addProduct, clearCart } = useContext(CartContext);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false); // Estado para el spinner
  useEffect(() => {
    if (cartProducts.length > 0 && products.length === 0) {
      setIsLoading(true);
      axios
        .post("/api/cart", { ids: cartProducts })
        .then((response) => {
          setProducts(response.data);
          setIsLoading(false);
        })
        .catch((error) => {
          console.error("Error en la solicitud al backend:", error);
          setIsLoading(false);
        });
    } else if (cartProducts.length === 0) {
      setProducts([]);
    }
  }, [cartProducts, products.length]); // Dependemos solo de cartProducts para evitar la repetición de solicitudes

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    if (window.location.href.includes("success")) {
      clearCart();
    }
  }, [clearCart]);  // Cambié el useEffect de `success` para que solo se ejecute cuando `clearCart` cambie
    // Helper function: Añádela al inicio del archivo

  function moreOfThisProduct(id, weight, priceUnit, flavor) {
    addProduct(id, weight, priceUnit, flavor); // Lógica simplificada
  }
  
  function lessOfThisProduct(id, weight, priceUnit, flavor) {
    removeProduct(id, weight, priceUnit, flavor); // Lógica simplificada
  }

  let total = 0;
  cartProducts.forEach((cartItem) => {
    total += cartItem.quantity * cartItem.priceUnit;
  });
  // Calcular el total general
  let totalGeneral = cartProducts.reduce(
    (sum, item) => sum + item.quantity * item.priceUnit,
    0
  );


  function goToWhatsapp() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const streetAddress = document.getElementById('streetAddress').value;
    const city = document.getElementById('city').value;
    const postalCode = document.getElementById('postalCode').value;
    const departamento = document.getElementById('departamento').value;
  
    let totalItems = 0; // Contador para el total de productos
    let message = `Hola, me gustaría realizar un pedido con los siguientes detalles:\n\n`;
  
    // Procesar cada producto en el carrito
    cartProducts.forEach((cartItem) => {
      const product = products.find(
        (p) =>
          p._id === cartItem.id &&
          p.weightAndPrices.some((w) => w.weight === cartItem.weight) &&
          p.flavors.includes(cartItem.flavor)
      );
  
      if (product) {
        const subtotal = cartItem.quantity * cartItem.priceUnit;
        totalItems += cartItem.quantity;
  
        // Construir el mensaje para el producto actual
        message += `- ${product.title} 
          (Peso: ${cartItem.weight}, Sabor: ${cartItem.flavor}, Cantidad: ${cartItem.quantity}): ${subtotal.toLocaleString('es-CO', { style: 'currency', currency: 'COP' })}\n`;
      }
    });
  
    // Agregar el total general y los datos de contacto al mensaje
    message += `\nCantidad total de productos: ${totalItems}\n`;
    message += `Total de la compra: ${totalGeneral.toLocaleString('es-CO', { style: 'currency', currency: 'COP' })}\n\n`;
  
    message += `Datos de contacto:\n`;
    message += `Nombre: ${name}\n`;
    message += `Email: ${email}\n`;
    message += `Dirección: ${streetAddress}\n`;
    message += `Ciudad: ${city}\n`;
    message += `Código Postal: ${postalCode}\n`;
    message += `Departamento: ${departamento}\n`;
  
    // Enviar mensaje a WhatsApp
    const whatsappURL = `https://wa.me/573105919885?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
  }
  

  return (
    <>
      <main className="flex bg-[#0a0a0a] items-center justify-center flex-col">
        <Navbar />
        <section className=" mt-0 inset-0">
          <div className='text-white mb-10 grid md:grid-cols-2 mt-4 md:mt-8 gap-[40px] md:gap-10 mx-2.5 md:mx-6'>
            {/* Box Products */}
            <div className='bg-neutral-900 rounded-[8.6px] p-5'>
              <h2 className="font-bold text-xl flex text-neutral-200">
                Carrito de compras
                <CartIcon 
                  className="mt-[6.6px] ml-2 h-[18px] sm:h-[18px] md:h-4 lg:h-5"
                />
              </h2>

              <p className="text-sm max-w-sm mt-2 text-neutral-300">
                ¡Mejora tu rendimiento! 💪 Completa tu compra con nuestros suplementos deportivos de alta calidad. ¡No te quedes sin ellos!
              </p>
              <br />
              <br />

              {/* Mostrar el spinner mientras se cargan los datos */}
              {isLoading ? (
                <div className="flex justify-center items-center my-10">
                  <ClipLoader color="#36d7b7" size={65} /> {/* Spinner */}
                </div>
              ) : (
                <>
                  {!cartProducts?.length && <div>Tu carrito de compras está vacío 😮</div>}
                  {products?.length > 0 && (
                    <Table>
                      <thead>
                        <tr>
                          <th>Producto  <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" /></th>
                          <th>Peso <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" /></th>
                          <th>Sabor <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" /></th>
                          {/*<th>Precio por Unidad</th>*/}
                          <th>Cantidad <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" /></th>
                          <th>Total <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" /></th>
                        </tr>
                      </thead>
                      {/* Mostrar productos en la tabla */}
                      <tbody>
                      {products.map((product) =>
                          product.weightAndPrices.map((weightPrice) =>
                            product.flavors.map((flavor) => {
                              // Encontrar el item en el carrito que coincide con el producto, peso y sabor
                              const cartItem = cartProducts.find(
                                (item) =>
                                  item.id === product._id &&
                                  item.weight === weightPrice.weight &&
                                  item.flavor === flavor // Comparar el sabor directamente
                              );

                              // Mostrar solo si hay cantidad en el carrito
                              if (!cartItem || cartItem.quantity <= 0) return null;

                              return (
                                <tr key={`${product._id}-${weightPrice.weight}-${flavor}`}>
                                  <td className="text-center">
                                    <div className="flex justify-center items-center">
                                      <ProductImageBox>
                                        <img src={product.images[0]} alt={product.title} />
                                      </ProductImageBox>
                                    </div>
                                    {product.title}
                                  </td>
                                  <td>{weightPrice.weight}</td>
                                  <td>{flavor}</td>
                                  <td>
                                    <button
                                      className="border-0 px-[3.1px] py-1.5 rounded cursor-pointer inline-flex items-center no-underline font-poppins font-medium text-sm bg-[#303030] text-white border-black mx-[2px]"
                                      onClick={() => lessOfThisProduct(product._id, weightPrice.weight, flavor)}
                                    >
                                      -
                                    </button>
                                    <QuantityLabel>{cartItem.quantity}</QuantityLabel>
                                    <button
                                      className="border-0 px-[1.9px] py-1.5 rounded cursor-pointer inline-flex items-center no-underline font-poppins font-medium text-sm bg-[#303030] text-white border-black mx-[2px]"
                                      onClick={() => moreOfThisProduct(product._id, weightPrice.weight, weightPrice.priceUnit, flavor)}
                                    >
                                      +
                                    </button>
                                  </td>
                                  <td>
                                    {(cartItem.quantity * weightPrice.priceUnit).toLocaleString("es-CO", {
                                      style: "currency",
                                      currency: "COP",
                                    })}
                                  </td>
                                </tr>
                              );
                            })
                          )
                        )}


                        {/* Fila Total */}
                        <tr>
                          <td colSpan="4" className="py-6 uppercase text-gray-300 font-semibold text-xs">
                            Total de la compra:
                          </td>
                          <td className="font-bold">
                            {totalGeneral.toLocaleString("es-CO", { style: "currency", currency: "COP" })}
                          </td>
                        </tr>
                      </tbody>
                    </Table>
                  )}
                </>
              )}

            <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" />
            </div>

            {/* Box of Order Information */}

            {!!cartProducts?.length && (
              <div className='bg-neutral-900 rounded-[8.6px] p-5'>

                <h2 className="font-bold text-xl text-neutral-200">
                  Bienvenido a Beast Supply
                </h2>

                <p className="text-sm max-w-sm mt-2 text-neutral-300">
                  Déjenos tus datos de contacto para realizar la entrega de tu pedido o de la persona 
                  que recibirá tu pedido.
                </p>

                <form className="my-8" >

                  <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2 mb-4">

                    <LabelInputContainer>
                      <Label htmlFor="name">Nombre y Apellido</Label>
                      <Input id="name" placeholder="Tyler Durden (Ejemplo)" type="text" />
                    </LabelInputContainer>

                  </div>

                  <LabelInputContainer className="mb-4">
                    <Label htmlFor="email">Dirección Email</Label>
                    <Input id="email" placeholder="projectmayhem@fc.com (Ejemplo)" type="email" />
                  </LabelInputContainer>

                  <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2 mb-4">

                    <LabelInputContainer>
                      <Label htmlFor="streetAddress">Dirección</Label>
                      <Input id="streetAddress" placeholder="Cll 9 # 70-90 (Ejemplo)" type="text" />
                    </LabelInputContainer>

                    <LabelInputContainer>
                      <Label htmlFor="city">Ciudad</Label>
                      <Input id="city" placeholder="Santiago de Cali (Ejemplo)" type="text" />
                    </LabelInputContainer>

                  </div>

                  <LabelInputContainer  className='mb-4'>
                      <Label htmlFor="postalCode">Codigo Postal</Label>
                      <Input id="postalCode" placeholder="760032 (Ejemplo)" type="text" />
                  </LabelInputContainer>

                  <LabelInputContainer className="mb-4">
                    <Label htmlFor="streetAddress">Conjunto Residencial - Bloque - Casa</Label>
                    <Input id="streetAddress" placeholder="Naturezza, Bloque 2, Apto. 212 (Ejemplo)" type="text" />
                  </LabelInputContainer>
                  <LabelInputContainer className="mb-4">
                    <Label htmlFor="departamento" className="text-white">
                      Departamento
                    </Label>
                    <Select 
                      id="departamento"
                    >
                      <option value="" disabled selected className="text-gray-500 bg-black hover:bg-gray-800">Seleccione un departamento</option>
                      <option value="Amazonas">Amazonas</option>
                      <option value="Antioquia">Antioquia</option>
                      <option value="Arauca">Arauca</option>
                      <option value="Atlántico">Atlántico</option>
                      <option value="Bolívar">Bolívar</option>
                      <option value="Boyacá">Boyacá</option>
                      <option value="Caldas">Caldas</option>
                      <option value="Caquetá">Caquetá</option>
                      <option value="Casanare">Casanare</option>
                      <option value="Cauca">Cauca</option>
                      <option value="Cesar">Cesar</option>
                      <option value="Chocó">Chocó</option>
                      <option value="Córdoba">Córdoba</option>
                      <option value="Cundinamarca">Cundinamarca</option>
                      <option value="Guainía">Guainía</option>
                      <option value="Guaviare">Guaviare</option>
                      <option value="Huila">Huila</option>
                      <option value="La Guajira">La Guajira</option>
                      <option value="Magdalena">Magdalena</option>
                      <option value="Meta">Meta</option>
                      <option value="Nariño">Nariño</option>
                      <option value="Norte de Santander">Norte de Santander</option>
                      <option value="Putumayo">Putumayo</option>
                      <option value="Quindío">Quindío</option>
                      <option value="Risaralda">Risaralda</option>
                      <option value="San Andrés y Providencia">San Andrés y Providencia</option>
                      <option value="Santander">Santander</option>
                      <option value="Sucre">Sucre</option>
                      <option value="Tolima">Tolima</option>
                      <option value="Valle del Cauca">Valle del Cauca</option>
                      <option value="Vaupés">Vaupés</option>
                      <option value="Vichada">Vichada</option>
                    </Select>
                  </LabelInputContainer>



                  <button
                    type='button'
                    onClick={goToWhatsapp}
                    className="
                      w-full inline-flex lg:h-16 md:h-15 sm:h-14 h-12  text-xs sm:text-sm md:text-xl animate-shimmer items-center justify-center z-40
                      rounded-lg border border-[#5d9a8c] bg-[linear-gradient(110deg,#000103,45%,#75ba75,55%,#000103)] 
                      bg-[length:200%_100%] px-3.5 font-normal md:font-medium text-slate-100 transition-colors focus:outline-none 
                      focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50
                    "
                  >
                    Realizar pedido
                    <WhatsAppIcon className="ml-2 h-3.5 sm:h-3.8 md:h-4 lg:h-5" />
                  </button>
                  <p className='text-gray-300 mt-4'>Al realizar el pedido el usuario acepta terminos y condiciones del sitio web.</p>
                  <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent my-8 h-[1px] w-full" />
                </form>
              </div>
            )}
            </div>
            
        </section>
        
        
      </main>
      <Footer />
    </>
  )
};


const LabelInputContainer = ({ children, className }) => {
  return (
    <div className={cn("flex flex-col space-y-2 w-full", className)}>
      {children}
    </div>
  );
};
