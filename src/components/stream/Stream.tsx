const albumQuery = encodeURIComponent('Adam Burgess Dreamkeeper');
const streaming = [
	{
		image: 'SpotifyLogo',
		name: 'Spotify',
		href: `https://open.spotify.com/search/${albumQuery}`,
		width: 240,
		height: 241,
	},
	{
		image: 'AppleMusicLogo',
		name: 'Apple Music',
		href: `https://music.apple.com/search?term=${albumQuery}`,
		width: 240,
		height: 240,
	},
	{
		image: 'DeezerLogo',
		name: 'Deezer',
		href: `https://www.deezer.com/search/${albumQuery}`,
		width: 240,
		height: 241,
	},
	{
		image: 'AmazonMusicLogo',
		name: 'Amazon Music',
		href: `https://music.amazon.com/search/${albumQuery}`,
		width: 240,
		height: 164,
	},
	{
		image: 'YoutubeMusicLogo',
		name: 'YouTube Music',
		href: `https://music.youtube.com/search?q=${albumQuery}`,
		width: 240,
		height: 237,
	},
]

export const Stream = () => {
	return (
		<section id="stream" className="content-area">
			<div data-reveal-group className="panel stream">
				<picture data-reveal-child>
					<source srcSet="pictures/AlbumArtwork/AlbumArt.webp" type="image/webp"/>
					<img
						src="pictures/AlbumArtwork/AlbumArt.png"
						alt="Dreamkeeper album cover"
						width={360}
						height={348}
						loading="lazy"
						decoding="async"
						className="album-cover"
					/>
				</picture>
				<h2 data-reveal-child>Stream <span style={{color:"var(--color-main-light)"}}>Dreamkeeper: The Album</span></h2>
				<div className="stream-grid">
					{streaming.map(({ image, name, href, width, height }) =>
						<a data-reveal-child key={image} href={href} target="_blank" rel="noopener noreferrer">
							<picture>
								<source srcSet={`pictures/StreamIcon/${image}.webp`} type="image/webp"/>
							<img
								src={`pictures/StreamIcon/${image}.png`}
								alt=""
								width={width}
								height={height}
								loading="lazy"
								decoding="async"
							/>
							</picture>
							<span>{name}</span>
						</a>
					)}
				</div>
			</div>
		</section>
	);
}
