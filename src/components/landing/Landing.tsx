export const Landing = () => {
	return (
		<section className="landing content-area">
			<div className="lead">
				<picture>
					<source
						srcSet="pictures/Moon/Moon.webp"
						type="image/webp"
					/>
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
			<p className="sublead">A collection of lullabies to shape for your child. Soften the sound, blend in ambient noise and find the mix that comforts them.</p>
			<div className="actions">
				<a href="#player" className="button">Try the player</a>
				<a href="#player" className="button outline" style={{outlineWidth:"2px"}}>
					<span className="symbol">⏵</span>
					Listen to a sample
				</a>
			</div>
			<div className='research'>
				<picture>
					<source
						srcSet="pictures/AustraliaIcon/AustraliaIcon.webp"
						type="image/webp"
					/>
					<img
						src="pictures/AustraliaIcon/AustraliaIcon.png"
						alt="Australia outline"
					/>
				</picture>
				<p>An Australian project, shaped<br/>with care and a little sleep science.</p>
			</div>
			<div className="art">
				<picture>
					<source
						srcSet="pictures/AlbumArtwork/AlbumBacking.webp"
						type="image/webp"
					/>
					<img
						src="pictures/AlbumArtwork/AlbumBacking.png"
						alt="Dreamkeeper album artwork"
					/>
				</picture>
				<div className="sparkles-scroll">
					<picture>
						<source
							srcSet="pictures/AlbumArtwork/AlbumSparkles.webp"
							type="image/webp"
						/>
						<img
							src="pictures/AlbumArtwork/AlbumSparkles.png"
							alt="Dreamkeeper album sparkles"
						/>
					</picture>
					<picture>
						<source
							srcSet="pictures/AlbumArtwork/AlbumSparkles.webp"
							type="image/webp"
						/>
						<img
							src="pictures/AlbumArtwork/AlbumSparkles.png"
							alt=""
						/>
					</picture>
				</div>
				<picture>
					<source
						srcSet="pictures/AlbumArtwork/AlbumText.webp"
						type="image/webp"
					/>
					<img
						src="pictures/AlbumArtwork/AlbumText.png"
						alt="Dreamkeeper album text"
					/>
				</picture>
			</div>
		</section>
	);
}