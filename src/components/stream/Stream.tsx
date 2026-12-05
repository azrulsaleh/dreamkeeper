import { Placeholder } from "../../svg/site/Placeholder";

const streaming = [
  ['SpotifyLogo.webp', 'Spotify'], ['AppleMusicLogo.webp', 'Apple Music'],
  ['DeezerLogo.webp', 'Deezer'], ['AmazonMusicLogo.webp', 'Amazon Music'],
  ['YoutubeMusicLogo.webp', 'YouTube Music'],
]

export const Stream = () => {
	return (
		<section className="panel album p-3 relative gap-0">
			<img className="album-cover" src={`pictures/01.HeroBanner_AlbumArtwork/herobanner.webp`} alt="Dreamkeeper album cover"/>
			<div className="w-max flex flex-col gap-5">
				<h2 className="text-3xl pl-5">Stream <span className="text-primary-12">Dreamkeeper: The Album</span></h2>
				<div className="stream-grid gap-0 divide-x divide-primary-10">
					{streaming.map(([image,name])=>
						<a href="#" key={image} className="px-5">
							<img src={`pictures/06.AlbumBanner/${image}`} alt=""/>
							<span className="text-sm font-semibold">{name}</span>
						</a>
					)}
				</div>
			</div>
			{/* <img className="stars" src={`pictures/06.AlbumBanner/StarsWithFaces.webp`} alt=""/> */}
			<div className="absolute top-0 right-0 flex h-full">
				<Placeholder />
			</div>
		</section>
	);
}