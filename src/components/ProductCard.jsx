
const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 border border-gray-100 flex flex-col h-full">
      <div className="relative pt-[100%] bg-gray-50">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="absolute inset-0 w-full h-full object-contain p-4"
          loading="lazy"
        />
        {product.discountPercentage > 0 && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            -{Math.round(product.discountPercentage)}%
          </div>
        )}
      </div>
      
      <div className="p-4 flex flex-col">
        <div className="text-xs text-gray-500 mb-1 uppercase tracking-wider font-semibold">
          {product.brand || product.category}
        </div>
        <h3 className="font-semibold text-gray-800 text-lg mb-2">
          {product.title}
        </h3>
        <p className="text-gray-600 text-sm mb-4">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
          <div>
            <span className="text-xl font-bold text-gray-900">${product.price}</span>
            {product.discountPercentage > 0 && (
              <span className="text-sm text-gray-400 line-through ml-2">
                ${Math.round(product.price / (1 - product.discountPercentage / 100))}
              </span>
            )}
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center bg-gray-100 px-2 py-1 rounded text-sm text-gray-700">
              <span className="text-yellow-500 mr-1">★</span> {product.rating}
            </div>
            {product.stock > 0 ? (
              <span className="text-xs text-green-600 mt-1">{product.stock} in stock</span>
            ) : (
              <span className="text-xs text-red-600 mt-1">Out of stock</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
