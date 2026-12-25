import { usePlayerSettingsStore } from '../../store/playerSettingsStore';

const blends = [
	{
		image: 'BlueBearReading.webp',
		title: 'Dreamkeeper',
		desc: 'The album mix, with a soft layer of noise',
		width: 781,
		height: 781,
	},
	{
		image: 'FairyCastle.webp',
		title: 'Soft and Ambient',
		desc: 'Hazy, mellow textures with rounded edges',
		width: 766,
		height: 669,
	},
	{
		image: 'ForestShootingStar.webp',
		title: 'Moonlight Piano',
		desc: 'Led by the piano, slow and simple',
		width: 766,
		height: 675,
	},
	{
		image: 'StarsWithFaces.webp',
		title: 'Starlight Voices',
		desc: 'Airy vocals drifting through gentle ambience',
		width: 750,
		height: 679,
	},
	{
		image: 'BearReadingToAnimals.webp',
		title: 'Warm and Cozy',
		desc: 'Low, muffled tones under a blanket of noise',
		width: 765,
		height: 713,
	},
]

export const Blend = () => {
	const applyBlendPreset = usePlayerSettingsStore(state => state.animateBlendPreset);

	return (
		<>
			<h2 data-reveal style={{textAlign:"center", fontSize:"1.5rem"}}>Choose a blend</h2>
			<div className="blend-grid">
				{blends.map(({image, title, desc, width, height}, index)=>
					<article data-reveal className="blend-card" key={image}>
						<img
							src={`pictures/BlendPresets/${image}`}
							alt={`${title} blend artwork`}
							width={width}
							height={height}
							loading="lazy"
							decoding="async"
						/>
						<div className="info">
							<h3>{title}</h3>
							<p>{desc}</p>
							<button
								type="button"
								onClick={() => applyBlendPreset(index)}
								className="button small"
							>
								{`Try this blend ➤`}
							</button>
						</div>
					</article>
				)}
			</div>
		</>
	);
}
