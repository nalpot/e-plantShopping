import PropTypes from 'prop-types';

const ProductCard = ({plant, onAddToCart, isInCart}) => (
	<div className="relative bg-white rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300">
		<img src={plant.image} alt={plant.name} className="w-full h-48 object-cover"/>
		<div className="p-4">
			<h3 className="text-xl font-bold mb-2">{plant.name}</h3>
			<p className="text-gray-600 mb-3 text-sm">{plant.description}</p>
			<p className="text-red-500 text-xl font-bold mb-4">{plant.cost}</p>
			<button
				className={`w-full py-2 px-4 rounded-lg transition-colors ${
					isInCart
						? 'bg-gray-400 cursor-not-allowed'
						: 'bg-green-600 hover:bg-green-700 text-white'
				}`}
				onClick={() => onAddToCart(plant)}
				disabled={isInCart}
			>
				{isInCart ? 'Added to Cart' : 'Add to Cart'}
			</button>
		</div>
		<span className="absolute top-0 right-0 bg-red-500 text-white px-2.5 py-1.5 rounded-bl-md">
			SALE
		</span>
	</div>
);

ProductCard.propTypes = {
	plant: PropTypes.shape({
		name: PropTypes.string.isRequired,
		description: PropTypes.string.isRequired,
		cost: PropTypes.string.isRequired,
		image: PropTypes.string.isRequired,
	}).isRequired,
	onAddToCart: PropTypes.func.isRequired,
	isInCart: PropTypes.bool.isRequired,
};

export default ProductCard;
