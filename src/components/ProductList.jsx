import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { addItem } from '../redux/CartSlice';

const plantsData = [
  // Category 1: Air Purifying Plants
  {
    category: "Air Purifying Plants",
    plants: [
      { name: "Snake Plant", price: 15, image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg", description: "Low maintenance plant that purifies air" },
      { name: "Spider Plant", price: 12, image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg", description: "Great for beginners, removes toxins" },
      { name: "Peace Lily", price: 18, image: "https://cdn.pixabay.com/photo/2019/06/25/07/17/peace-lily-4298363_1280.jpg", description: "Beautiful white flowers, cleans air" },
      { name: "Boston Fern", price: 14, image: "https://cdn.pixabay.com/photo/2014/12/11/11/14/fern-564543_1280.jpg", description: "Lush green fronds, natural humidifier" },
      { name: "Rubber Plant", price: 22, image: "https://cdn.pixabay.com/photo/2020/04/18/04/21/rubber-5056886_1280.jpg", description: "Glossy leaves, easy to care for" },
      { name: "Pothos", price: 10, image: "https://cdn.pixabay.com/photo/2018/11/15/10/32/plants-3816945_1280.jpg", description: "Trailing vine, very hardy" },
    ]
  },
  // Category 2: Succulents
  {
    category: "Succulents",
    plants: [
      { name: "Echeveria", price: 8, image: "https://cdn.pixabay.com/photo/2020/04/07/10/51/succulent-5013222_1280.jpg", description: "Rosette-shaped, drought tolerant" },
      { name: "Aloe Vera", price: 11, image: "https://cdn.pixabay.com/photo/2018/04/17/18/46/aloe-vera-3327577_1280.jpg", description: "Medicinal properties, easy care" },
      { name: "Jade Plant", price: 13, image: "https://cdn.pixabay.com/photo/2013/01/04/17/52/jade-plant-74003_1280.jpg", description: "Symbol of good luck, long-lived" },
      { name: "Haworthia", price: 9, image: "https://cdn.pixabay.com/photo/2020/06/04/18/21/haworthia-5259795_1280.jpg", description: "Compact, perfect for windowsills" },
      { name: "String of Pearls", price: 16, image: "https://cdn.pixabay.com/photo/2017/08/07/20/58/succulent-2607628_1280.jpg", description: "Unique trailing succulent" },
      { name: "Zebra Plant", price: 10, image: "https://cdn.pixabay.com/photo/2020/05/15/18/46/haworthia-5174411_1280.jpg", description: "Striped leaves, low maintenance" },
    ]
  },
  // Category 3: Flowering Plants
  {
    category: "Flowering Plants",
    plants: [
      { name: "Orchid", price: 25, image: "https://cdn.pixabay.com/photo/2019/02/11/16/43/orchid-3990579_1280.jpg", description: "Elegant blooms, exotic beauty" },
      { name: "African Violet", price: 14, image: "https://cdn.pixabay.com/photo/2016/11/23/18/27/african-violets-1854093_1280.jpg", description: "Compact, colorful flowers" },
      { name: "Anthurium", price: 20, image: "https://cdn.pixabay.com/photo/2014/05/26/15/45/flamingo-flower-354736_1280.jpg", description: "Heart-shaped red flowers" },
      { name: "Begonia", price: 12, image: "https://cdn.pixabay.com/photo/2021/05/03/13/18/begonia-6226226_1280.jpg", description: "Vibrant colors, easy to grow" },
      { name: "Kalanchoe", price: 11, image: "https://cdn.pixabay.com/photo/2020/07/28/06/12/kalanchoe-5444349_1280.jpg", description: "Long-lasting blooms" },
      { name: "Bromeliad", price: 19, image: "https://cdn.pixabay.com/photo/2016/10/20/18/21/bromeliad-1756159_1280.jpg", description: "Tropical, exotic appearance" },
    ]
  },
  // Category 4: Tropical Plants
  {
    category: "Tropical Plants",
    plants: [
      { name: "Monstera", price: 30, image: "https://cdn.pixabay.com/photo/2019/07/10/18/22/monstera-4329757_1280.jpg", description: "Iconic split leaves, trendy" },
      { name: "Bird of Paradise", price: 35, image: "https://cdn.pixabay.com/photo/2019/11/05/16/12/strelitzia-4603903_1280.jpg", description: "Dramatic foliage, statement plant" },
      { name: "Fiddle Leaf Fig", price: 40, image: "https://cdn.pixabay.com/photo/2020/04/02/11/50/houseplant-4994816_1280.jpg", description: "Large violin-shaped leaves" },
      { name: "Calathea", price: 22, image: "https://cdn.pixabay.com/photo/2020/12/03/14/26/calathea-5800237_1280.jpg", description: "Beautiful patterned leaves" },
      { name: "Philodendron", price: 18, image: "https://cdn.pixabay.com/photo/2017/09/06/15/48/philodendron-2722624_1280.jpg", description: "Heart-shaped leaves, easy care" },
      { name: "Dracaena", price: 24, image: "https://cdn.pixabay.com/photo/2017/09/06/21/37/dracaena-marginata-2723411_1280.jpg", description: "Tall and dramatic, low light tolerant" },
    ]
  },
];

function Navbar() {
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">Paradise Nursery</Link>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/products">Plants</Link>
        <Link to="/cart" className="cart-icon">
          Cart
          {totalQuantity > 0 && <span className="cart-count">{totalQuantity}</span>}
        </Link>
      </div>
    </nav>
  );
}

function ProductList() {
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({
      ...prev,
      [plant.name]: true,
    }));
  };

  return (
    <div>
      <Navbar />
      <div className="product-list-container">
        <h1>Our Plants Collection</h1>
        <p style={{ textAlign: 'center', marginBottom: '30px', color: '#666' }}>
          Cart Items: {totalQuantity}
        </p>

        {plantsData.map((category, categoryIndex) => (
          <div key={categoryIndex} className="category-section">
            <h2>{category.category}</h2>
            <div className="product-grid">
              {category.plants.map((plant, plantIndex) => (
                <div key={plantIndex} className="product-card">
                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="product-image"
                    onError={(e) => {
                      e.target.src = 'https://cdn.pixabay.com/photo/2016/11/29/04/19/ocean-1867285_1280.jpg';
                    }}
                  />
                  <div className="product-info">
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <div className="product-price">${plant.price}</div>
                    <button
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(plant)}
                      disabled={addedToCart[plant.name]}
                    >
                      {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
