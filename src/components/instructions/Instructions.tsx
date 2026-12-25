const steps = [
	{
		image: '01.Click',
		title: 'Choose a blend',
		desc: 'Pick a starting blend that feels right.',
		width: 288,
		height: 107,
	},
	{
		image: '02.Faders',
		title: 'Adjust the layers',
		desc: 'Shape the music with easy, intuitive controls.',
		width: 288,
		height: 129,
	},
	{
		image: '03.MusicNote',
		title: 'Music adapts',
		desc: 'Dreamkeeper responds and creates in real time.',
		width: 288,
		height: 138,
	},
	{
		image: '04.Heart',
		title: 'Rest and reset',
		desc: 'Calm, comforting music for better rest.',
		width: 288,
		height: 118,
	},
]

export const Instructions = () => {
	return (
		<section id="steps" className="content-area relative" style={{overflow:"clip"}}>
			<div className="panel">
				<h2 data-reveal className="instructions-title">Create the perfect music for your child</h2>
				<div className="instructions">
					{steps.map(({image, title, desc, width, height})=>
						<article data-reveal key={image}>
							<picture>
								<source srcSet={`pictures/StepsIcon/${image}.webp`} type="image/webp" />
								<img
									src={`pictures/StepsIcon/${image}.png`}
									alt=""
									width={width}
									height={height}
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
					width={288}
					height={251}
					loading="lazy"
					decoding="async"
					className="instructions-art"
				/>
			</picture>
		</section>
	);
}
