export const Landing = () => {
	return (
		<section id="about" className="landing content-area">
			<div className="lead">
				<picture>
					<source srcSet="pictures/Moon/Moon.webp" />
					<img
						src="pictures/Moon/Moon.png"
						alt="Moon artwork"
						className="moon"
					/>
				</picture>
				<h1>
					<span className="nowrap">Gentle music for</span>
					&#32;
					<span className="nowrap">little dreamers</span>
				</h1>
			</div>
			<p className="sublead">A customizable lullaby experience guided by research, and designed for comfort.</p>
			<div className="actions">
				<a href="#player" className="button">Try the player</a>
				<a href="#player" className="button outline" style={{outlineWidth:"2px"}}>
					<span className="symbol">⏵</span>
					Listen to a sample
				</a>
			</div>
			<div className='research'>
				<picture>
					<source srcSet="pictures/AustraliaIcon/AustraliaIcon.webp" />
					<img
						src="pictures/AustraliaIcon/AustraliaIcon.png"
						alt="Australia outline"
					/>
				</picture>
				<p>Developed in consultation with<br/> sleep researchers in Australia</p>
			</div>
			<img
				src={`pictures/AlbumArtwork/herobanner.webp`}
				alt="Dreamkeeper album artwork"
				className="art"
			/>
		</section>
	);
}