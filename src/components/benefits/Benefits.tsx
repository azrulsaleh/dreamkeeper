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
						<b>Beautiful music</b>
						<small>Gentle, evolving compositions that support rest</small>
					</span>
				</div>
				<div data-reveal>
					<Wave />
					<span>
						<b>Calming sounds</b>
						<small>Nature and noise profiles to soothe and settle</small>
					</span>
				</div>
				<div data-reveal>
					<Faders />
					<span>
						<b>Shape the sound</b>
						<small>Adjust layers and filters to find what works</small>
					</span>
				</div>
			</div>
		</section>
	);
}
