import { useEffect } from 'react'
import { Nav } from './components/nav/Nav'
import { Landing } from './components/landing/Landing'
import { Blend } from './components/blend/Blend'
import Player from './components/player/Player'
import { Benefits } from './components/benefits/Benefits'
import { Instructions } from './components/instructions/Instructions'
import { Stream } from './components/stream/Stream'
import { Contact } from './components/contact/Contact'
import { Credits } from './components/credits/Credits'

function App() {
	useEffect(() => {
		if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
			return;

		let lastScrollY = window.scrollY;
		let scrollDirection: 'up' | 'down' | null = null;
		const trackScrollDirection = () => {
			const currentScrollY = window.scrollY;
			if (currentScrollY !== lastScrollY)
				scrollDirection = currentScrollY < lastScrollY ? 'up' : 'down';
			lastScrollY = currentScrollY;
		};
		window.addEventListener('scroll', trackScrollDirection, { passive: true });

		const observer = new IntersectionObserver(entries => {
			entries.forEach(entry => {
				const target = entry.target as HTMLElement;
				if (entry.isIntersecting) {
					target.classList.add('is-visible');
				} else if (
					scrollDirection === 'up' &&
					entry.boundingClientRect.top >= window.innerHeight
				) {
					target.classList.remove('is-visible');
				}
			});
		}, { threshold: 0.12 });
		
		const targets = document.querySelectorAll<HTMLElement>('main > section, .blend-card, .instructions article, .player.relative');
		targets.forEach(target => {
			target.classList.add('scroll-reveal');
			observer.observe(target);
		});

		return () => {
			observer.disconnect();
			window.removeEventListener('scroll', trackScrollDirection);
		};
	}, []);

	return (
		<>
			<Nav />
			<main id="home">
				<Landing />
				<Benefits />
				<section id="player" className="content-area">
					<div className='panel'>
						<Blend />
						<Player/>
					</div>
				</section>
				<Instructions />
				<Stream />
				<Contact />
				<Credits />
			</main>
		</>
	);
}
export default App
