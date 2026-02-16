import React from 'react'
import Navbar from '../../components/global/Navbar.js'
import Center from '../../components/global/Center.js'
import Footer from '../../components/global/Footer'


export default function ProductsPage({products}) {
  return (
    <>
    <main className="flex bg-[#0a0a0a] items-center justify-center flex-col">
        <Navbar />
        <section className="w-full max-w-5xl px-6 py-16 text-white">
            <div className="space-y-16">

                {/* TÉRMINOS Y CONDICIONES */}
                <div>
                <h2 className="text-3xl font-bold mb-6">TÉRMINOS Y CONDICIONES</h2>
                <p className="text-sm text-gray-400 mb-6">Última actualización: 15/02/2026</p>

                <h3 className="text-xl font-semibold mt-6 mb-2">1. Información general</h3>
                <p className="text-gray-300">
                    El presente documento regula los términos y condiciones aplicables al uso del sitio web,
                    en adelante “EL SITIO”, dedicado a la comercialización de suplementos alimenticios y
                    productos deportivos en Colombia. Al acceder y realizar compras, el usuario acepta
                    los presentes términos y condiciones.
                </p>

                <h3 className="text-xl font-semibold mt-6 mb-2">2. Naturaleza de los productos</h3>
                <p className="text-gray-300">
                    Los productos comercializados son suplementos alimenticios. No son medicamentos
                    y no están destinados a diagnosticar, tratar, curar o prevenir enfermedades.
                    Cada producto cuenta con el respectivo registro o notificación sanitaria ante
                    la autoridad competente cuando la normativa colombiana lo exige.
                </p>

                <h3 className="text-xl font-semibold mt-6 mb-2">3. Requisitos de edad</h3>
                <p className="text-gray-300">
                    Para realizar compras en EL SITIO el usuario debe ser mayor de 18 años.
                </p>

                <h3 className="text-xl font-semibold mt-6 mb-2">4. Responsabilidad del usuario</h3>
                <ul className="list-disc list-inside text-gray-300 space-y-1">
                    <li>Ha leído la información del producto antes de adquirirlo.</li>
                    <li>Es responsable de verificar posibles alergias o condiciones médicas.</li>
                    <li>Consultará con su médico antes de consumir suplementos si padece alguna enfermedad.</li>
                </ul>

                <h3 className="text-xl font-semibold mt-6 mb-2">5. Limitación de responsabilidad</h3>
                <ul className="list-disc list-inside text-gray-300 space-y-1">
                    <li>Uso inadecuado del producto.</li>
                    <li>Consumo en contra de recomendaciones médicas.</li>
                    <li>Reacciones adversas derivadas de condiciones preexistentes no informadas.</li>
                    <li>Autoprescripción en personas con enfermedades diagnosticadas.</li>
                </ul>

                <h3 className="text-xl font-semibold mt-6 mb-2">6. Modificaciones</h3>
                <p className="text-gray-300">
                    EL SITIO podrá actualizar los presentes términos en cualquier momento sin previo aviso.
                </p>
                </div>


                {/* POLÍTICA DE USO DE SUPLEMENTOS */}
                <div>
                <h2 className="text-3xl font-bold mb-6">POLÍTICA DE USO DE SUPLEMENTOS</h2>
                <p className="text-sm text-gray-400 mb-6">Última actualización: [Fecha]</p>

                <h3 className="text-xl font-semibold mt-6 mb-2">1. Naturaleza de los suplementos</h3>
                <p className="text-gray-300">
                    Los suplementos comercializados están destinados a complementar la alimentación
                    y el entrenamiento físico. No reemplazan una dieta balanceada ni tratamientos médicos.
                </p>

                <h3 className="text-xl font-semibold mt-6 mb-2">2. Personas con condiciones médicas</h3>
                <p className="text-gray-300 mb-2">
                    Las siguientes personas deben consultar con su médico antes de consumir cualquier suplemento:
                </p>
                <ul className="list-disc list-inside text-gray-300 space-y-1">
                    <li>Hipertensión</li>
                    <li>Diabetes</li>
                    <li>Enfermedades cardiovasculares</li>
                    <li>Problemas renales</li>
                    <li>Trastornos metabólicos</li>
                    <li>Mujeres embarazadas o en lactancia</li>
                </ul>

                <h3 className="text-xl font-semibold mt-6 mb-2">3. Responsabilidad en el consumo</h3>
                <p className="text-gray-300">
                    EL SITIO no realiza asesoría médica, diagnósticos ni prescripciones.
                    El consumo es responsabilidad exclusiva del usuario.
                </p>

                <h3 className="text-xl font-semibold mt-6 mb-2">4. Dosis</h3>
                <p className="text-gray-300">
                    No se debe exceder la dosis sugerida por el fabricante.
                    El uso indebido puede generar efectos adversos.
                </p>
                </div>


                {/* DESCARGO DE RESPONSABILIDAD MÉDICA */}
                <div>
                <h2 className="text-3xl font-bold mb-6">DESCARGO DE RESPONSABILIDAD MÉDICA</h2>
                <p className="text-sm text-gray-400 mb-6">Última actualización: [Fecha]</p>

                <p className="text-gray-300 mb-4">
                    La información publicada en este sitio web tiene fines informativos y comerciales.
                    No sustituye la consulta médica profesional.
                </p>

                <ul className="list-disc list-inside text-gray-300 space-y-1">
                    <li>No son medicamentos.</li>
                    <li>No sustituyen tratamientos médicos.</li>
                    <li>No están destinados a diagnosticar, tratar o curar enfermedades.</li>
                </ul>

                <p className="text-gray-300 mt-4">
                    Si el usuario presenta alguna condición médica, está bajo tratamiento farmacológico
                    o presenta síntomas persistentes, debe consultar con su profesional de salud antes
                    de consumir cualquier suplemento. El uso de los productos es bajo responsabilidad del consumidor.
                </p>
                </div>

            </div>
        </section>
               
      </main>
      <Footer />
    </>
  )
}


