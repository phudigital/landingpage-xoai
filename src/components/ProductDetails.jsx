import React from 'react';

const ProductDetails = ({ data }) => {
  if (!data || !data.product_details) return null;

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center mb-12">
          <div className="inline-block">
            <span className="text-6xl mb-4 block animate-float">🥭</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-leaf-800 mb-4">
            Về Sản Phẩm
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-leaf-500 to-mango-500 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div 
            className="prose prose-lg md:prose-xl max-w-none prose-headings:text-leaf-800 prose-p:text-gray-700 prose-a:text-mango-600 prose-strong:text-leaf-700 prose-ul:text-gray-700"
            dangerouslySetInnerHTML={{ __html: data.product_details }}
          />
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
