export const Benefits = () => {
	return (
		<section id="about" className="content-area">
			<div className="panel benefits">
				<div data-reveal>
					<picture>
						<source
							srcSet="pictures/BenefitsIcon/UI_Note.webp"
							type="image/webp"
						/>
						<img
							src="pictures/BenefitsIcon/UI_Note.png"
							alt="Musical note icon"
							width={120}
							height={120}
							loading="lazy"
							decoding="async"
						/>
					</picture>
					<span>
						<b>Gentle music</b>
						<small>Slowly evolving lullabies for piano, cello and voice</small>
					</span>
				</div>
				<div data-reveal>
					<picture>
						<source
							srcSet="pictures/BenefitsIcon/UI_Calm.webp"
							type="image/webp"
						/>
						<img
							src="pictures/BenefitsIcon/UI_Calm.png"
							alt="Calming wave icon"
							width={120}
							height={120}
							loading="lazy"
							decoding="async"
						/>
					</picture>
					<span>
						<b>Calming noise</b>
						<small>Soft ambient sound to soothe and settle</small>
					</span>
				</div>
				<div data-reveal>
					<picture>
						<source
							srcSet="pictures/BenefitsIcon/UI_Mixer.webp"
							type="image/webp"
						/>
						<img
							src="pictures/BenefitsIcon/UI_Mixer.png"
							alt="Mixer icon"
							width={120}
							height={120}
							loading="lazy"
							decoding="async"
						/>
					</picture>
					<span>
						<b>Shape the mix</b>
						<small>Blend and soften until it feels right for your child</small>
					</span>
				</div>
			</div>
		</section>
	);
}
