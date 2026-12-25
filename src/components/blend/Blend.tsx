import { usePlayerSettingsStore } from '../../store/playerSettingsStore';

const blends = [
	['BlueBearReading.webp', 'Dreamkeeper', 'The album mix, with a soft layer of noise'],
	['FairyCastle.webp', 'Soft and Ambient', 'Hazy, mellow textures with rounded edges'],
	['ForestShootingStar.webp', 'Moonlight Piano', 'Led by the piano, slow and simple'],
	['StarsWithFaces.webp', 'Starlight Voices', 'Airy vocals drifting through gentle ambience'],
	['BearReadingToAnimals.webp', 'Warm and Cozy', 'Low, muffled tones under a blanket of noise'],
]

export const Blend = () => {
	const applyBlendPreset = usePlayerSettingsStore(state => state.animateBlendPreset);

	return (
		<>
			<h2 data-reveal style={{textAlign:"center", fontSize:"1.5rem"}}>Choose a blend</h2>
			<div className="blend-grid">
				{blends.map(([image,title,desc], index)=>
					<article data-reveal className="blend-card" key={image}>
						<img
							src={`pictures/BlendPresets/${image}`}
							alt={`${title} blend artwork`}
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
