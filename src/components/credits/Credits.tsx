const creditsArt = [
	{
		image: 'AdamBurgess',
		alt: 'Adam Burgess credited for composer, creator and piano artwork',
		name: 'Adam Burgess',
		extra: 'Composer and creator',
		instrument: 'Piano',
		anim: 'sway',
		width: 360,
		height: 310,
	}, 
	{
		image: 'AnitaQuayle',
		alt: 'Anita Quayle credited for cello artwork',
		name: 'Anita Quayle',
		instrument: 'Cello',
		anim: 'rotate',
		width: 360,
		height: 609,
	}, 
	{
		image: 'BronwynHicks',
		alt: 'Bronwyn Hicks credited for vocals artwork',
		name: 'Bronwyn Hicks',
		instrument: 'Vocals',
		anim: 'bop',
		width: 360,
		height: 328,
	},
]

type Acknowledgement = [
	string,
	[string, string][]
];
const acknowledgement: Acknowledgement[] = [
	[
		"Sound & Production",
		[
			["Jack Prest", "Mixing & Mastering"],
			["Samantha Van Sluis", "Copying"]
		]
	],
	[
		"Technology & Research",
		[
			["Azrul Saleh", "Software Programming"],
			["Dr. Elizabeth Maher", "Research Consulting"],
			["Dr. Jessica Guy", "Research Consulting"]
		]
	],
	[
		"Visuals & Artworks",
		[
			["Kayla Madison", "Art Direction"],
			["Tinna Guo", "Album Artwork"],
			["Placeholder", "Website Artwork"]
		]
	]
]

export const Credits = () => {
	return (
		<section id="credits" className="content-area relative">
			<div className="credits panel">
				<div className="info">
					<div className='details'>
						<h2 data-reveal>Made with care</h2>
						<h3 data-reveal>Meet the creators behind Dreamkeeper</h3>
						<p data-reveal>We're composers, musicians, artists and dreamers, creating gentle sound worlds to help little ones rest and recharge.</p>
					</div>
					<div className="trio">
						{creditsArt.map(({ image, alt, name, extra, instrument, anim, width, height }) =>
							<div data-reveal key={image} className="frame">
								<picture>
									<source srcSet={`pictures/CreditsArt/${image}.webp`} type="image/webp" />
									<img
										src={`pictures/CreditsArt/${image}.png`}
										alt={`${alt}`} className={`${anim}`}
										width={width}
										height={height}
										loading="lazy"
										decoding="async"
									/>
								</picture>
								<div>
									<h3>{name}</h3>
									<h4>{extra}</h4>
								</div>
								<hr />
								<h4>{instrument}</h4>
							</div>
						)}
					</div>
				</div>
				<div className="panel">
					<ul>
						{acknowledgement.map(([title, people]) =>
							<li data-reveal key={title}>
								<h6 style={{color:"var(--color-main"}}>{title}</h6>
								<div className="ack">
									{people.map(([name, role]) => 
										<div key={name} className="person">
											<span>{name}</span>
											<span style={{color:"var(--color-main)",textAlign:"end"}}>{role}</span>
										</div>
									)}
								</div>
							</li>
						)}
					</ul>
					<div className="government">
						<p data-reveal>
							This project has been assisted by the Australian Government through Creative Australia, its principal arts investment and advisory body
						</p>
						<picture data-reveal>
							<source
								srcSet={`pictures/Creative_Australia_Govt/Creative_Australia_Govt.webp`}
								type="image/webp"
							/>
							<img
								src={`pictures/Creative_Australia_Govt/Creative_Australia_Govt.png`}
								alt="Australian Government and Creative Australia"
								width={1440}
								height={320}
								loading="lazy"
								decoding="async"
							/>
						</picture>
					</div>
				</div>
			</div>
		</section>
	);
}
