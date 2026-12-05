import { Placeholder } from "../../svg/site/Placeholder";

export const Landing = () => {
	return (
		<section className="hero" id="about">
			<div className="hero-copy">
				<h1>Gentle music<br/>for little dreamers</h1>
				<p className="lead">A customizable lullaby experience guided by research, and designed for comfort.</p>
				<div className="actions text-lg">
					<a
						href="#player"
						className="button px-8 py-2"
					>
						Try the player
					</a>
					<a
						href="#player"
						className="
							button outline outline-primary-10
							flex gap-2 px-3 py-2
					">
						<span
							className="
								border-2 border-primary-10 rounded-full
								text-primary-10
								text-xs text-center content-center
								h-7 aspect-square pl-0.5
						">
							▶
						</span>
						Listen to a sample
					</a>
				</div>
				<div className='flex place-content-center place-items-center gap-5'>
					<div className='flex h-10'><Placeholder/></div>
					<p className="research m-0">Developed in consultation with<br/> sleep researchers in Australia</p>
				</div>
			</div>
			<img className="hero-art" src={`pictures/01.HeroBanner_AlbumArtwork/herobanner.webp`} alt="Dreamkeeper album artwork"/>
		</section>
	);
}