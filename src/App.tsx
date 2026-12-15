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
	return (
		<div className="bg">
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
		</div>
	);
}
export default App
