import React, { ReactNode } from 'react';

interface ProductsGridProps {
  children: ReactNode;
}

const ProductsGrid: React.FC<ProductsGridProps> = ({ children }) => {
  return (
    <div className='mx-auto w-full max-w-[1400px] px-4 md:px-10'>
      <div data-reveal-group className='grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4'>
        {children}
      </div>
    </div>
  );
};

export default ProductsGrid;
