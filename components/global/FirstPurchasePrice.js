import { FIRST_PURCHASE, SALE, withFirstPurchase } from '../../lib/pricing.js';

const formatCOP = (n) =>
  Number(n || 0).toLocaleString('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 });

// Precio de un producto con dos casos:
// - Oferta vigente (`compareAt` viene del servidor): Antes tachado = precio regular,
//   Ahora = precio de oferta, que es el que se cobra a todos.
// - Sin oferta: precio regular tachado + precio con el código de primera compra.
export default function FirstPurchasePrice({ price, compareAt, size = 'sm', prefix = null, align = 'left' }) {
  if (!price) return null;
  const big = size === 'lg';
  const center = align === 'center';
  const onSale = !!compareAt && compareAt > price;
  const before = onSale ? compareAt : price;
  const now = onSale ? price : withFirstPurchase(price);
  const percent = Math.round((onSale ? SALE.rate : FIRST_PURCHASE.rate) * 100);

  return (
    <div className={center ? 'text-center' : ''}>
      <p className={`flex flex-wrap items-baseline gap-x-2 ${center ? 'justify-center' : ''}`}>
        {prefix}
        <s className={big ? 'text-lg text-humo-grey' : 'text-[12px] text-humo-grey'}>
          <span className="sr-only">{onSale ? 'Antes: ' : 'Precio: '}</span>
          {formatCOP(before)}
        </s>
        <span className={`font-semibold text-[#b3261e] ${big ? 'text-2xl' : 'text-[15px]'}`}>
          <span className="sr-only">{onSale ? 'Ahora: ' : 'Con código de primera compra: '}</span>
          {formatCOP(now)}
        </span>
      </p>
      <p className={`text-humo-grey ${big ? 'mt-1 text-xs' : 'text-[10px] leading-snug'}`}>
        {onSale ? (
          <>
            <span className="font-medium text-[#b3261e]">-{percent}%</span> hasta el {SALE.until}
          </>
        ) : (
          <>
            con código <span className="font-medium text-humo-ink">{FIRST_PURCHASE.code}</span> · 1ª compra
          </>
        )}
      </p>
    </div>
  );
}
