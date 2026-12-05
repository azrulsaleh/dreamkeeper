import { Placeholder } from '../../svg/site/Placeholder'

export const Header = () => {
	return (
		<header className="site-nav min-h-15">
			<a
				href="#home"
				className="
					brand
					flex place-content-center place-items-center gap-2
			">
				<div className='flex h-8'>
					<Placeholder />
				</div>
				<span className='text-lg'>Dreamkeeper</span>
			</a>
			<nav
				aria-label="Main"
				className='text-sm'
			>
				<a href="#home">Home</a>
				<a href="#about">About</a>
				<a href="#player">The Player</a>
				<a href="#credits">Credits</a>
				<a href="#faq">FAQ</a>
				<a href="#contact">Contact</a>
			</nav>
			<a
				href="#player"
				className="
					button small
					py-0.5 px-4
					text-sm
			">
				Jump to Player
			</a>
		</header>
	);
}