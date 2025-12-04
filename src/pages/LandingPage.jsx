import AboutUs from './AboutUs.jsx';
import PropTypes from 'prop-types';

const LandingPage = ({onGetStarted}) => (
	<div className="relative w-full h-screen">
		<div
			className="absolute inset-0 bg-cover bg-center"
			style={{
				backgroundImage: 'url(https://cdn.pixabay.com/photo/2017/07/13/08/59/greenhouse-2499758_1280.jpg)',
				filter: 'brightness(0.6)'
			}}
		/>

		<div className="relative backdrop-blur-sm z-10 h-full flex items-center justify-center bg-black bg-opacity-40 px-4 overflow-y-auto">
			<div className="flex flex-col lg:flex-row items-center justify-center gap-8 max-w-7xl mx-auto py-8">
				<div className="text-center text-white max-w-md">
					<h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome To Paradise Nursery</h1>
					<div className="w-12 h-0.5 bg-green-500 mx-auto mb-4"/>
					<p className="text-xl md:text-2xl mb-8">Where Green Meets Serenity</p>
					<button
						className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-xl transition-colors"
						onClick={onGetStarted}
					>
						Get Started
					</button>
				</div>

				<div className="hidden lg:block">
					<AboutUs/>
				</div>
			</div>
		</div>
	</div>
);

LandingPage.propTypes = {
	onGetStarted: PropTypes.func.isRequired
};

export default LandingPage;
