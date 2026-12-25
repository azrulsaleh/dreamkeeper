const albumQuery = encodeURIComponent('Adam Burgess Dreamkeeper');
const streaming = [
	{ image: 'SpotifyLogo', name: 'Spotify', href: `https://open.spotify.com/search/${albumQuery}` },
	{ image: 'AppleMusicLogo', name: 'Apple Music', href: `https://music.apple.com/search?term=${albumQuery}` },
	{ image: 'DeezerLogo', name: 'Deezer', href: `https://www.deezer.com/search/${albumQuery}` },
	{ image: 'AmazonMusicLogo', name: 'Amazon Music', href: `https://music.amazon.com/search/${albumQuery}` },
	{ image: 'YoutubeMusicLogo', name: 'YouTube Music', href: `https://music.youtube.com/search?q=${albumQuery}` },
]

export const Stream = () => {
	return (
		<section id="stream" className="content-area">
			<div data-reveal-group className="panel stream">
				<img
					data-reveal
					src={`pictures/AlbumArtwork/herobanner.webp`}
					alt="Dreamkeeper album cover"
					loading="lazy"
					decoding="async"
					className="album-cover"
				/>
				<h2 data-reveal>Stream <span style={{color:"var(--color-main)"}}>Dreamkeeper: The Album</span></h2>
				<div className="stream-grid">
					{streaming.map(({ image, name, href }) =>
						<a data-reveal-child key={image} href={href} target="_blank" rel="noopener noreferrer">
							<picture>
								<source srcSet={`pictures/StreamIcon/${image}.webp`} type="image/webp"/>
							<img
								src={`pictures/StreamIcon/${image}.png`}
								alt=""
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
