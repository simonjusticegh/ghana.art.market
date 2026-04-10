import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { getProductDetails } from '../services/productService';
import { addToCart } from '../store/slices/cartSlice';
import LoadingSpinner from '../components/LoadingSpinner';
import Message from '../components/Message';

const ProductPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProductDetails(id);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const addToCartHandler = () => {
    dispatch(
      addToCart({
        product: product._id,
        name: product.name,
        image: product.images[0],
        price: product.price,
        quantity: qty,
      })
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <Message variant="error">{error}</Message>;
  if (!product) return null;

  return (
    <div>
      <Link to="/" className="text-amber-700 hover:underline mb-6 inline-block">
        &larr; Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <img
            src={product.images?.[0]}
            alt={product.name}
            className="w-full rounded-xl object-cover shadow-lg"
            style={{ maxHeight: '480px' }}
          />
          {product.images?.length > 1 && (
            <div className="flex gap-2 mt-3">
              {product.images.slice(1).map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`${product.name} ${i + 2}`}
                  className="w-20 h-20 object-cover rounded-lg border-2 border-transparent hover:border-amber-500 cursor-pointer"
                />
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>

          {product.artisan && (
            <p className="text-gray-600 mb-1">
              By <span className="font-semibold text-green-800">{product.artisan.name}</span>
              {product.artisan.region && (
                <span className="text-gray-500"> &mdash; {product.artisan.region}</span>
              )}
            </p>
          )}

          {product.region && !product.artisan && (
            <p className="text-gray-500 mb-1">Region: {product.region}</p>
          )}

          <p className="text-3xl font-bold text-amber-700 my-4">${product.price}</p>

          {product.category && (
            <span className="inline-block bg-amber-100 text-amber-800 text-sm px-3 py-1 rounded-full mb-4 capitalize">
              {product.category}
            </span>
          )}

          {product.description && (
            <div className="mb-4">
              <h3 className="font-semibold text-lg mb-1">About this piece</h3>
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            </div>
          )}

          {product.culturalStory && (
            <div className="mb-4 bg-amber-50 border-l-4 border-amber-500 p-4 rounded">
              <h3 className="font-semibold mb-1">Cultural Story</h3>
              <p className="text-gray-700 italic text-sm leading-relaxed">{product.culturalStory}</p>
            </div>
          )}

          {product.materials && (
            <p className="text-sm text-gray-600 mb-4">
              <span className="font-medium">Materials:</span> {product.materials}
            </p>
          )}

          {product.isOneOfAKind && (
            <p className="text-sm text-red-600 font-semibold mb-4">One-of-a-Kind Piece</p>
          )}

          <div className="flex items-center gap-4 mb-6">
            <label htmlFor="qty" className="font-medium">Quantity:</label>
            <select
              id="qty"
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="border rounded px-3 py-1"
            >
              {[...Array(Math.min(product.stockQuantity || 5, 10)).keys()].map((x) => (
                <option key={x + 1} value={x + 1}>
                  {x + 1}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={addToCartHandler}
            disabled={!product.stockQuantity || product.stockQuantity === 0}
            className={`w-full py-3 rounded-lg font-semibold transition ${
              added
                ? 'bg-green-600 text-white'
                : product.stockQuantity === 0
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-amber-600 text-white hover:bg-amber-700'
            }`}
          >
            {product.stockQuantity === 0 ? 'Out of Stock' : added ? 'Added to Cart!' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
