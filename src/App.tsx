import Player from './components/player/Player'
import { Header } from './components/header/Header'
import { Landing } from './components/landing/Landing'
import { Blend } from './components/blend/Blend'
import './css/site.css'
import { Benefits } from './components/benefits/Benefits'
import { Instructions } from './components/instructions/Instructions'
import { Stream } from './components/stream/Stream'
import { Contact } from './components/contact/Contact'
import { Credits } from './components/credits/Credits'
// import { FAQ } from './components/faq/FAQ'
import { Placeholder } from './svg/site/Placeholder'

function App() {
	return (
		<>
			<title>Dreamkeeper — Gentle music for little dreamers</title>
			<Header />
			<main id="home">
				<Landing />
				<Benefits />
				<section className="panel p-6" id="player">
					<Blend />
					<Player/>
				</section>
				<Instructions />
				<Stream />
				<Contact />
				<Credits />
				{/* <FAQ /> */}
			</main>
			{/* <footer>© Dreamkeeper</footer> */}
			<div className='relative'>
				<div className='absolute bottom-0 left-0 h-25 w-25'>
					<Placeholder />
				</div>
				<div className='absolute bottom-0 right-0 h-25 w-25'>
					<Placeholder />
				</div>
			</div>
		</>
	);
}
export default App
