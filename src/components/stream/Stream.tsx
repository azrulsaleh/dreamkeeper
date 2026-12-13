import { Placeholder } from "../../svg/site/Placeholder";

const streaming = [
  ['SpotifyLogo.webp', 'Spotify'], ['AppleMusicLogo.webp', 'Apple Music'],
  ['DeezerLogo.webp', 'Deezer'], ['AmazonMusicLogo.webp', 'Amazon Music'],
  ['YoutubeMusicLogo.webp', 'YouTube Music'],
]

export const Stream = () => {
	return (
		<section className="content-area">
			<div className="panel stream">
				<img className="album-cover" src={`pictures/01.HeroBanner_AlbumArtwork/herobanner.webp`} alt="Dreamkeeper album cover"/>
				<h2>Stream <span style={{color:"var(--color-main)"}}>Dreamkeeper: The Album</span></h2>
				<div className="stream-grid">
					{streaming.map(([image,name])=>
						<a href="#" key={image}>
							<img src={`pictures/06.AlbumBanner/${image}`} alt=""/>
							<span>{name}</span>
						</a>
					)}
				</div>
			</div>
		</section>
	);
}