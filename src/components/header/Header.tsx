import { useState } from 'react';
import { Placeholder } from '../../svg/site/Placeholder'

export const Header = () => {
	const [menuOpen, setMenuOpen] = useState(false);

	return (
		<header className="sticky-nav">
			<div className="nav-area content-area">
				<div className='control'>
					<a href="#home" onClick={() => setMenuOpen(false)} className="brand">
						<Placeholder />
						<span className='text-lg'>Dreamkeeper</span>
					</a>
					<button
						className={`menu-toggle ${menuOpen ? 'active' : ''}`}
						onClick={() => setMenuOpen(!menuOpen)}
						aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
						aria-expanded={menuOpen}
						aria-controls='navigation-menu'
						>
						<span></span>
						<span></span>
						<span></span>
					</button>
				</div>
				<nav
					id="main-navigation"
					aria-label="Main navigation"
					className={menuOpen ? 'nav-open' : ''}
				>
					<a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
					<a href="#about" onClick={() => setMenuOpen(false)}>About</a>
					<a href="#player" onClick={() => setMenuOpen(false)}>The Player</a>
					<a href="#credits" onClick={() => setMenuOpen(false)}>Credits</a>
					<a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
					<a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
				</nav>
				<a href="#player" className="cta text-center">Jump to Player</a>
			</div>
		</header>
	);
}