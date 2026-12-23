import { useRef, useState, type KeyboardEvent } from 'react';
import { Placeholder } from '../../svg/site/Placeholder'

export const Nav = () => {
	const [menuOpen, setMenuOpen] = useState(false);
	const toggleRef = useRef<HTMLButtonElement>(null);
	const closeMenu = () => {
		setMenuOpen(false);
	};
	// Escape closes the mobile menu and returns focus to its toggle.
	const onMenuKeyDown = (event: KeyboardEvent<HTMLElement>) => {
		if (event.key === 'Escape' && menuOpen) {
			event.preventDefault();
			closeMenu();
			toggleRef.current?.focus();
		}
	};

	return (
		<header className="sticky-nav">
			<div className="nav-area content-area">
				<div className='control'>
					<a href="#home" onClick={closeMenu} className="brand">
						<picture>
							<source
								srcSet='pictures/MoonUI_White/MoonUI_White.webp'
								type='image/webp'
							/>
							<img
								src='pictures/MoonUI_White/MoonUI_White.webp'
								alt='Brand Logo'
							/>
						</picture>
						<span className='text-lg'>Dreamkeeper</span>
					</a>
					<button
						type="button"
						ref={toggleRef}
						onClick={() => setMenuOpen(!menuOpen)}
						onKeyDown={onMenuKeyDown}
						aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
						aria-expanded={menuOpen}
						aria-controls='main-navigation'
						className={`menu-toggle ${menuOpen ? 'active' : ''}`}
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
					onKeyDown={onMenuKeyDown}
				>
					<a href="#home" onClick={closeMenu}>Home</a>
					<a href="#about" onClick={closeMenu}>About</a>
					<a href="#player" onClick={closeMenu}>The Player</a>
					<a href="#credits" onClick={closeMenu}>Credits</a>
					<a href="#contact" onClick={closeMenu}>Contact</a>
				</nav>
				<a href="#player" className="cta text-center">Jump to Player</a>
			</div>
		</header>
	);
}
