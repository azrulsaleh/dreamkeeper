import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Nav } from './components/nav/Nav'
import { Landing } from './components/landing/Landing'
import { Blend } from './components/blend/Blend'
import { Benefits } from './components/benefits/Benefits'
import { Instructions } from './components/instructions/Instructions'
import { Stream } from './components/stream/Stream'
import { Contact } from './components/contact/Contact'
import { Credits } from './components/credits/Credits'
import { usePlayerEngine } from './hooks/usePlayerEngine'
import type { PlayerEngine } from './hooks/usePlayerEngine'

const Player = lazy(() => import('./components/player/Player'));

function DeferredPlayer({ engine }: { engine: PlayerEngine }) {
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
		<div id="player" ref={containerRef}>
			{shouldMount && (
				<Suspense fallback={<div className="player" aria-hidden="true" />}>
					<Player {...engine} />
				</Suspense>
			)}
		</div>
	);
}

function App() {
	const playerEngine = usePlayerEngine();
	useEffect(() => {
		if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches)
			return;

		const observer = new IntersectionObserver(entries => {
			entries.forEach(entry => {
				const target = entry.target as HTMLElement;
				if (entry.isIntersecting) {
					target.classList.add('is-visible');
					target.querySelectorAll<HTMLElement>('[data-reveal-child]').forEach(child => child.classList.add('is-visible'));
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
		};
	}, []);

	return (
		<>
			<Nav />
			<main id="home">
				<Landing />
				<Benefits />
				<section id="blend" className="content-area">
					<div className='panel'>
						<Blend handlePlay={playerEngine.handlePlay} />
						<DeferredPlayer engine={playerEngine} />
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
