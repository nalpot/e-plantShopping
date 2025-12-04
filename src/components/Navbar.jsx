import PropTypes from 'prop-types';

const Navbar = ({cartCount, onHomeClick, onPlantsClick, onCartClick}) => {
	return (
		<nav className="bg-green-600 text-white p-4 sticky top-0 z-50">
			<div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
				<button onClick={onHomeClick} className="flex items-center gap-3 hover:opacity-80 transition-opacity">
					<img
						src="https://cdn.pixabay.com/photo/2020/08/05/13/12/eco-5465432_1280.png"
						alt="Logo"
						className="w-16 h-16 rounded-full"
					/>
					<div className="text-left">
						<h3 className="text-2xl font-bold">Paradise Nursery</h3>
						<p className="text-sm italic">Where Green Meets Serenity</p>
					</div>
				</button>

				<div className="flex items-center gap-6 text-xl">
					<button onClick={onPlantsClick} className="hover:opacity-80 transition-opacity">
						Plants
					</button>
					<button onClick={onCartClick} className="relative hover:opacity-80 transition-opacity">
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="w-12 h-12" fill="white">
							<circle cx="80" cy="216" r="12"/>
							<circle cx="184" cy="216" r="12"/>
							<path
								d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
								fill="none"
								stroke="white"
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth="12"
							/>
						</svg>
						{cartCount > 0 && (
							<span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
								{cartCount}
							</span>
						)}
					</button>
				</div>
			</div>
		</nav>
	);
};

Navbar.propTypes = {
	cartCount: PropTypes.number.isRequired,
	onHomeClick: PropTypes.func.isRequired,
	onPlantsClick: PropTypes.func.isRequired,
	onCartClick: PropTypes.func.isRequired
};

export default Navbar;
