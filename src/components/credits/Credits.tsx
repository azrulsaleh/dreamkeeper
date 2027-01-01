const creditsArt = [
	{
		image: 'AdamBurgess',
		alt: '',
		name: 'Adam Burgess',
		extra: 'Composer and creator',
		instrument: 'Piano',
		anim: 'sway',
		width: 360,
		height: 310,
	}, 
	{
		image: 'AnitaQuayle',
		alt: '',
		name: 'Anita Quayle',
		instrument: 'Cello',
		anim: 'rotate',
		width: 360,
		height: 609,
	}, 
	{
		image: 'BronwynHicks',
		alt: '',
		name: 'Bronwyn Hicks',
		instrument: 'Vocals',
		anim: 'bop',
		width: 360,
		height: 328,
	},
]

type Acknowledgement = [
	string,
	[string, string][],
	string?,
	[string, string][]?,
];
const acknowledgement: Acknowledgement[] = [
	[
		"Sound & Production",
		[
			["Jack Prest", "Mixing & Mastering"],
			["Samantha van der Sluis", "Copying"]
		],
		"Technology",
		[
			["Azrul Saleh", "Website & Audio Player"],
		]
	],
	[
		"Artwork & Visuals",
		[
			["Kayla Madison", "Art Direction"],
			["Tinna Guo", "Album Artwork"],
			["Jia Arif", "Marketing Visuals"]
		]
	],
	[
		"",
		[
			["With special thanks to Professor Sarah Blunden (Sensible Sleep), Dr Jessica Guy (Infant Sleep Scientist) and Rebekah Robertson.", ""]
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
								<div style={{gap:"none"}}>
									<h3>{name}</h3>
									{extra && <h4>{extra}</h4>}
								</div>
								<hr />
								<h4>{instrument}</h4>
							</div>
						)}
					</div>
				</div>
				<div className="panel">
					<ul>
						{acknowledgement.map(([title, people, title2, people2]) =>
							<li data-reveal key={title}>
								{title && <h4 style={{color:"var(--color-main-light"}}>{title}</h4>}
								<div className="ack">
									{people.map(([name, role]) => 
										<div key={name} className="person">
											<span>{name}</span>
											<span style={{color:"var(--color-main-light)",textAlign:"end"}}>{role}</span>
										</div>
									)}
								</div>
								{
									title2 && people2 &&
									<>
										<h4 style={{color:"var(--color-main-light", marginTop:"2rem"}}>{title2}</h4>
										<div className="ack">
											{people2.map(([name, role]) => 
												<div key={name} className="person">
													<span>{name}</span>
													<span style={{color:"var(--color-main-light)",textAlign:"end"}}>{role}</span>
												</div>
											)}
										</div>
									</>
								}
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
