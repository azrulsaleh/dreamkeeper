import { Overlay } from "../overlay/Overlay";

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
					<img
						data-reveal
						src={`pictures/07.Credits/credits.webp`}
						alt="Dreamkeeper creators Adam Burgess, Anita Quayle and Bronwyn Rose"
					/>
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
						<picture>
							<source
								src={`pictures/Creative_Australia_Govt/Creative_Australia_Govt.webp`}
								type="image/webp"
							/>
							<img
								data-reveal
								src={`pictures/Creative_Australia_Govt/Creative_Australia_Govt.png`}
								alt="Australian Government and Creative Australia"
							/>
						</picture>
					</div>
				</div>
			</div>
			<Overlay />
		</section>
	);
}
