import { Header } from './components/header/Header'
import { Landing } from './components/landing/Landing'
import { Blend } from './components/blend/Blend'
import Player from './components/player/Player'
import { Benefits } from './components/benefits/Benefits'
import { Instructions } from './components/instructions/Instructions'
import { Stream } from './components/stream/Stream'
import { Contact } from './components/contact/Contact'
import { Credits } from './components/credits/Credits'
// import { FAQ } from './components/faq/FAQ'

function App() {
	return (
		<div className="bg">
			<Header />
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
				{/* <FAQ /> */}
			</main>
		</div>
	);
}
export default App
