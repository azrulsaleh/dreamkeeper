import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Nav } from './components/nav/Nav'
import { Landing } from './components/landing/Landing'
import { Blend } from './components/blend/Blend'
import { Benefits } from './components/benefits/Benefits'
import { Instructions } from './components/instructions/Instructions'
import { Stream } from './components/stream/Stream'
import { Contact } from './components/contact/Contact'
import { Credits } from './components/credits/Credits'

const Player = lazy(() => import('./components/player/Player'));

function DeferredPlayer() {
	const containerRef = useRef<HTMLDivElement>(null);
	const [shouldMount, setShouldMount] = useState(false);

	useEffect(() => {
		const container = containerRef.current;
		if (!container || !('IntersectionObserver' in window)) {
			setShouldMount(true);
			return;
		}

		const observer = new IntersectionObserver(([entry]) => {
			if (entry.isIntersecting) {
				setShouldMount(true);
				observer.disconnect();
			}
		}, { rootMargin: '600px 0px' });
		observer.observe(container);
		return () => observer.disconnect();
	}, []);

	return (
		<div ref={containerRef}>
			{shouldMount && (
				<Suspense fallback={<div className="player" aria-hidden="true" />}>
					<Player />
				</Suspense>
			)}
		</div>
	);
}

function App() {
	useEffect(() => {
		if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
			return;

		// let lastScrollY = window.scrollY;
		// let scrollDirection: 'up' | 'down' | null = null;
		// const trackScrollDirection = () => {
			// const currentScrollY = window.scrollY;
			// if (currentScrollY !== lastScrollY)
				// scrollDirection = currentScrollY < lastScrollY ? 'up' : 'down';
			// lastScrollY = currentScrollY;
		// };
		// window.addEventListener('scroll', trackScrollDirection, { passive: true });

		const observer = new IntersectionObserver(entries => {
			entries.forEach(entry => {
				const target = entry.target as HTMLElement;
				if (entry.isIntersecting) {
					target.classList.add('is-visible');
					target.querySelectorAll<HTMLElement>('[data-reveal-child]').forEach(child => child.classList.add('is-visible'));
				// } else if (scrollDirection === 'up' && entry.boundingClientRect.top >= window.innerHeight) {
				// 	target.classList.remove('is-visible');
				// 	target.querySelectorAll<HTMLElement>('[data-reveal-child]').forEach(child => child.classList.remove('is-visible'));
				}
			});
		}, { threshold: 0.12 });
		
		const targets = document.querySelectorAll<HTMLElement>('[data-reveal], [data-reveal-group]');
		const sectionTargets = new Map<HTMLElement, HTMLElement[]>();
		targets.forEach(target => {
			if (target.hasAttribute('data-reveal')) {
				target.classList.add('scroll-reveal');
				const section = target.closest<HTMLElement>('section');
				if (section) {
					const items = sectionTargets.get(section) ?? [];
					items.push(target);
					sectionTargets.set(section, items);
				}
			}
			observer.observe(target);
		});
		sectionTargets.forEach(items => {
			items.forEach((item, index) => {
				item.style.setProperty('--reveal-delay', `${index * 40}ms`);
			});
		});

		return () => {
			observer.disconnect();
			// window.removeEventListener('scroll', trackScrollDirection);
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
						<DeferredPlayer />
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
