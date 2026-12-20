import { usePlayerSettingsStore } from '../../store/playerSettingsStore';

const blends = [
	['BlueBearReading.webp', 'Soft and minimal', 'A gentle blend with space to breathe'],
	['FairyCastle.webp', 'Soft and minimal', 'A gentle blend with space to breathe'],
	['ForestShootingStar.webp', 'Soft and minimal', 'A gentle blend with space to breathe'],
	['StarsWithFaces.webp', 'Soft and minimal', 'A gentle blend with space to breathe'],
	['BearReadingToAnimals.webp', 'Soft and minimal', 'A gentle blend with space to breathe'],
]

export const Blend = () => {
	const applyBlendPreset = usePlayerSettingsStore(state => state.animateBlendPreset);

	return (
		<>
			<h2 data-reveal style={{textAlign:"center", fontSize:"1.5rem"}}>Choose a blend</h2>
			<div className="blend-grid">
				{blends.map(([image,title,desc], index)=>
					<article data-reveal className="blend-card" key={image}>
						<img src={`pictures/03.BlendPresets/${image}`} alt={`${title} blend artwork`}/>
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
