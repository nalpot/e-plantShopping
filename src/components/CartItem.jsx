import {useDispatch, useSelector} from 'react-redux';
import {removeItem, updateQuantity} from '../store/CartSlice.jsx';
import PropTypes from 'prop-types';

const CartItem = ({onContinueShopping}) => {
	const cart = useSelector(state => state.cart.items);
	const dispatch = useDispatch();

	const calculateTotalAmount = () => {
		return cart.reduce((total, item) => total + parseInt(item.cost.slice(1)) * item.quantity, 0);
	};

	const handleIncrement = (item) => {
		dispatch(updateQuantity({...item, quantity: item.quantity + 1}));
	};

	const handleDecrement = (item) => {
		if (item.quantity <= 1) {
			dispatch(removeItem(item.name));
			return;
		}
		dispatch(updateQuantity({...item, quantity: item.quantity - 1}));
	};

	const handleRemove = (item) => {
		dispatch(removeItem(item.name));
	};

	const calculateTotalCost = (item) => {
		return item.quantity * parseInt(item.cost.slice(1));
	};

	const handleCheckout = (e) => {
		e.preventDefault();
		alert('Functionality to be added for future reference');
	};

	return (
		<div className="max-w-7xl mx-auto px-4 py-8">
			<h2 className="text-3xl font-bold text-center mb-8">Total Cart Amount: ${calculateTotalAmount()}</h2>

			<div className="grid grid-cols-1 gap-6 mb-8">
				{cart.map(item => (
					<div key={item.name} className="bg-white rounded-lg shadow-md p-6 flex flex-col md:flex-row gap-6">
						<img className="w-full md:w-48 h-48 object-cover rounded-lg" src={item.image} alt={item.name}/>

						<div className="flex-1 flex flex-col justify-between">
							<div>
								<h3 className="text-2xl font-bold mb-2">{item.name}</h3>
								<p className="text-xl text-green-600 mb-4">{item.cost}</p>
							</div>

							<div className="flex items-center gap-4 mb-4">
								<button
									className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg text-xl font-bold"
									onClick={() => handleDecrement(item)}
								>
									-
								</button>
								<span className="text-xl font-bold">{item.quantity}</span>
								<button
									className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg text-xl font-bold"
									onClick={() => handleIncrement(item)}
								>
									+
								</button>
							</div>

							<div className="flex items-center justify-between">
								<p className="text-xl font-bold">Total: ${calculateTotalCost(item)}</p>
								<button
									className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg"
									onClick={() => handleRemove(item)}
								>
									Delete
								</button>
							</div>
						</div>
					</div>
				))}
			</div>

			<div className="flex flex-col sm:flex-row gap-4 justify-center">
				<button
					className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg text-lg"
					onClick={onContinueShopping}
				>
					Continue Shopping
				</button>
				<button
					className="bg-green-600 hover:bg-green-700 text-white px-12 py-3 rounded-lg text-lg"
					onClick={handleCheckout}
				>
					Checkout
				</button>
			</div>
		</div>
	);
};

CartItem.propTypes = {
	onContinueShopping: PropTypes.func.isRequired
};

export default CartItem;


