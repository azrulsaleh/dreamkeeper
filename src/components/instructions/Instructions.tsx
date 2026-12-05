const steps = [
  ['01.Click.webp', 'Choose a blend', 'Pick a starting blend that feels right.'],
  ['02.Faders.webp', 'Adjust the layers', 'Shape the music with easy, intuitive controls.'],
  ['03.MusicNote.webp', 'Music adapts', 'Dreamkeeper responds and creates in real time.'],
  ['04.Heart.webp', 'Rest and reset', 'Calm, comforting music for better rest.'],
]

export const Instructions = () => {
	return (
		<section className="flex border border-primary-10 relative p-5">
			<div className="flex flex-col gap-2">
				<h2 className='text-lg'>Create the perfect music for your child</h2>
				<div className="
					step-grid w-200
				">
					{steps.map(([image,title,desc],i)=>
						<article key={image} className='h-30'>
							{/* <span className="step-number">{i+1}.</span>  */}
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
				className="absolute h-40 top-0 right-0 translate-x-5"
				src={`pictures/05.MoreControl/AnimalsWithBook.webp`}
				alt="Illustrated bedtime storybook"
			/>
		</section>
	);
}