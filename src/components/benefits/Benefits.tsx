import { Faders } from "../../svg/benefits/Faders";
import { MusicNote } from "../../svg/benefits/MusicNote";
import { Wave } from "../../svg/benefits/Wave";

export const Benefits = () => {
	return (
		<section id="about" className="content-area">
			<div className="panel benefits">
				<div data-reveal>
					<MusicNote />
					<span>
						<b>Gentle music</b>
						<small>Slowly evolving lullabies for piano, cello and voice</small>
					</span>
				</div>
				<div data-reveal>
					<Wave />
					<span>
						<b>Calming noise</b>
						<small>Soft ambient sound to soothe and settle</small>
					</span>
				</div>
				<div data-reveal>
					<Faders />
					<span>
						<b>Shape the mix</b>
						<small>Blend and soften until it feels right for your child</small>
					</span>
				</div>
			</div>
		</section>
	);
}
