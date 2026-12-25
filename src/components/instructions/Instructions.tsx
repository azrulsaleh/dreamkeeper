const steps = [
  ['01.Click', 'Choose a blend', 'Pick a starting blend that feels right.'],
  ['02.Faders', 'Adjust the layers', 'Shape the music with easy, intuitive controls.'],
  ['03.MusicNote', 'Music adapts', 'Dreamkeeper responds and creates in real time.'],
  ['04.Heart', 'Rest and reset', 'Calm, comforting music for better rest.'],
]

export const Instructions = () => {
	return (
		<section id="steps" className="content-area relative" style={{overflow:"clip"}}>
			<div className="panel">
				<h2 data-reveal className="instructions-title">Create the perfect music for your child</h2>
				<div className="instructions">
					{steps.map(([image,title,desc])=>
						<article data-reveal key={image}>
							<picture>
								<source srcSet={`pictures/StepsIcon/${image}.webp`} type="image/webp" />
								<img
									src={`pictures/StepsIcon/${image}.png`}
									alt=""
									loading="lazy"
									decoding="async"
									className='h-10 my-2'
								/>
							</picture>
							<div className='px-5'>
								<h3 className='text-xs'><b>{title}</b></h3>
								<p className='text-xs opacity-60'>{desc}</p>
							</div>
						</article>
					)}
				</div>
			</div>
			<picture data-reveal>
				<source
					srcSet="pictures/Animals_AsleepBook/Animals_AsleepBook.webp"
					type="image/webp"
				/>
				<img
					src="pictures/Animals_AsleepBook/Animals_AsleepBook.png"
					alt="Illustrated bedtime storybook"
					loading="lazy"
					decoding="async"
					className="instructions-art"
				/>
			</picture>
		</section>
	);
}
