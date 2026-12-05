const blends = [
  ['BlueBearReading.webp', 'Soft and minimal', 'A gentle blend with space to breathe'],
  ['FairyCastle.webp', 'Soft and minimal', 'A gentle blend with space to breathe'],
  ['ForestShootingStar.webp', 'Soft and minimal', 'A gentle blend with space to breathe'],
  ['StarsWithFaces.webp', 'Soft and minimal', 'A gentle blend with space to breathe'],
  ['BearReadingToAnimals.webp', 'Soft and minimal', 'A gentle blend with space to breathe'],
]

export const Blend = () => {
	return (
		<>
			<h2 className='text-xl'>Choose a blend</h2>
			<div className="blend-grid">
				{blends.map(([image,title,desc])=>
					<article className="blend-card p-0" key={image}>
						<img src={`pictures/03.BlendPresets/${image}`} alt=""/>
						<h3>{title}</h3>
						<p className='text-xs'>{desc}</p>
						<button
							type="button"
							className="
								button small
								text-xs
								py-0.5 m-2
						">
							{`Try this blend >`}
						</button>
					</article>
				)}
			</div>
		</>
	);
}