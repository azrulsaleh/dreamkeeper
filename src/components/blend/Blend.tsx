import { usePlayerSettingsStore } from '../../store/playerSettingsStore';
import type { PlayerEngine } from '../../hooks/usePlayerEngine';

const blends = [
	{
		image: 'BlueBearReading',
		title: 'Dreamkeeper',
		desc: 'The album mix, with a soft layer of noise',
		width: 781,
		height: 781,
	},
	{
		image: 'FairyCastle',
		title: 'Soft and Ambient',
		desc: 'Hazy, mellow textures with rounded edges',
		width: 766,
		height: 669,
	},
	{
		image: 'ForestShootingStar',
		title: 'Moonlight Piano',
		desc: 'Led by the piano, slow and simple',
		width: 766,
		height: 675,
	},
	{
		image: 'StarsWithFaces',
		title: 'Starlight Voices',
		desc: 'Airy vocals drifting through gentle ambience',
		width: 750,
		height: 679,
	},
	{
		image: 'BearReadingToAnimals',
		title: 'Warm and Cozy',
		desc: 'Low, muffled tones under a blanket of noise',
		width: 765,
		height: 713,
	},
]

export const Blend = ({ handlePlay }: Pick<PlayerEngine, 'handlePlay'>) => {
	const applyBlendPreset = (index: number) => {
		usePlayerSettingsStore.getState().animateBlendPreset(index);
		void handlePlay();
	};

	return (
		<>
			<h2 data-reveal style={{textAlign:"center", fontSize:"1.5rem"}}>Choose a blend</h2>
			<div className="blend-grid">
				{blends.map(({image, title, desc, width, height}, index)=>
					<article data-reveal className="blend-card" key={image}>
						<picture>
							<source srcSet={`pictures/BlendPresets/${image}.webp`} type='image/webp'/>
							<img
								src={`pictures/BlendPresets/${image}.png`}
								alt=''
								width={width}
								height={height}
								loading="lazy"
								decoding="async"
							/>
						</picture>
						<div className="info">
							<h3>{title}</h3>
							<p>{desc}</p>
							<a
								href="#player"
								onClick={() => applyBlendPreset(index)}
								className="button small"
							>
								{`Try this blend ➤`}
							</a>
						</div>
					</article>
				)}
			</div>
		</>
	);
}
