import {useState} from 'react';
import ProductList from './pages/ProductList.jsx';
import CartItem from './components/CartItem.jsx';
import {useSelector} from 'react-redux';
import LandingPage from './pages/LandingPage.jsx';
import Navbar from './components/Navbar.jsx';

function App() {
	const [view, setView] = useState('landing');
	const cart = useSelector(state => state.cart.items);
	const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

	return (
		<div className="min-h-screen bg-gray-100">
			{view === 'landing' ? (
				<LandingPage onGetStarted={() => setView('products')}/>
			) : (
				<>
					<Navbar
						cartCount={cartCount}
						onHomeClick={() => setView('landing')}
						onPlantsClick={() => setView('products')}
						onCartClick={() => setView('cart')}
					/>
					{view === 'products' ? (
						<ProductList/>
					) : (
						<CartItem onContinueShopping={() => setView('products')}/>
					)}
				</>
			)}
		</div>
	);
}

export default App;



