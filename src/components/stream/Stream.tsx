const albumQuery = encodeURIComponent('Adam Burgess Dreamkeeper');
const streaming = [
	{ image: 'SpotifyLogo.webp', name: 'Spotify', href: `https://open.spotify.com/search/${albumQuery}` },
	{ image: 'AppleMusicLogo.webp', name: 'Apple Music', href: `https://music.apple.com/search?term=${albumQuery}` },
	{ image: 'DeezerLogo.webp', name: 'Deezer', href: `https://www.deezer.com/search/${albumQuery}` },
	{ image: 'AmazonMusicLogo.webp', name: 'Amazon Music', href: `https://music.amazon.com/search/${albumQuery}` },
	{ image: 'YoutubeMusicLogo.webp', name: 'YouTube Music', href: `https://music.youtube.com/search?q=${albumQuery}` },
]

export const Stream = () => {
	return (
		<section className="content-area">
			<div data-reveal-group className="panel stream">
				<img data-reveal className="album-cover" src={`pictures/01.HeroBanner_AlbumArtwork/herobanner.webp`} alt="Dreamkeeper album cover"/>
				<h2 data-reveal>Stream <span style={{color:"var(--color-main)"}}>Dreamkeeper: The Album</span></h2>
				<div className="stream-grid">
					{streaming.map(({ image, name, href }) =>
						<a data-reveal-child key={image} href={href} target="_blank" rel="noopener noreferrer">
							<img src={`pictures/06.AlbumBanner/${image}`} alt=""/>
							<span>{name}</span>
						</a>
					)}
				</div>
			</div>
		</section>
	);
}
