const steps = [
  ['01.Click.webp', 'Choose a blend', 'Pick a starting blend that feels right.'],
  ['02.Faders.webp', 'Adjust the layers', 'Shape the music with easy, intuitive controls.'],
  ['03.MusicNote.webp', 'Music adapts', 'Dreamkeeper responds and creates in real time.'],
  ['04.Heart.webp', 'Rest and reset', 'Calm, comforting music for better rest.'],
]

export const Instructions = () => {
	return (
		<section className="content-area relative">
			<div className="panel">
				<h2 style={{fontSize:"1.125rem", marginBottom:"1rem"}}>Create the perfect music for your child</h2>
				<div className="instructions">
					{steps.map(([image,title,desc])=>
						<article key={image}>
							<img
								src={`pictures/05.MoreControl/${image}`}
								alt=""
								className='h-10 my-2'
							/>
							<div className='px-5'>
								<h3 className='text-xs'><b>{title}</b></h3>
								<p className='text-xs opacity-60'>{desc}</p>
							</div>
						</article>
					)}
				</div>
			</div>
			<img
				src={`pictures/05.MoreControl/AnimalsWithBook.webp`}
				alt="Illustrated bedtime storybook"
				className="instructions-art"
			/>
		</section>
	);
}