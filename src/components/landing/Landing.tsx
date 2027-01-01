export const Landing = () => {
	return (
		<section className="landing content-area">
			<div className="lead">
				<picture>
					<source srcSet="pictures/Moon/Moon.webp" type="image/webp" />
					<img src="pictures/Moon/Moon.png" alt="" className="moon" />
				</picture>
				<h1>
					<span className="nowrap">Gentle music for</span>
					&#32;
					<span className="nowrap">little dreamers</span>
				</h1>
			</div>
			<p className="sublead">A collection of lullabies to shape for your child. Soften the sound, mix in ambient noise and find the blend that comforts them</p>
			<div className="actions">
				<a href="#player" className="button">Try the player</a>
				<div className='research'>
					<picture>
						<source
							srcSet="pictures/AustraliaIcon/AustraliaIcon.webp"
							type="image/webp"
						/>
						<img
							src="pictures/AustraliaIcon/AustraliaIcon.png"
							alt=""
							width="55.555"
							height="50"
						/>
					</picture>
					<p>An Australian project, shaped<br/>with care and a little sleep science.</p>
				</div>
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
						fetchPriority="high"
						loading="eager"
						width="480"
						height="480"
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
							alt=""
							width="480"
							height="480"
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
							width="480"
							height="480"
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
						alt=""
						width="480"
						height="480"
					/>
				</picture>
			</div>
		</section>
	);
}
