import { Faders } from "../../svg/benefits/Faders";
import { MusicNote } from "../../svg/benefits/MusicNote";
import { Wave } from "../../svg/benefits/Wave";

export const Benefits = () => {
	return (
		<section className="benefits">
			<div>
				<div className="
					bg-primary-10/40 rounded-full h-12 aspect-square
					text-center content-center
				">
					<MusicNote />
				</div>
				<span>
					<b>Beautiful music</b>
					<small>Gentle, evolving compositions that support rest</small>
				</span>
			</div>
			<div>
				<div className="
					bg-primary-10/40 rounded-full h-12 aspect-square
					text-center content-center
				">
					<Wave />
				</div>
				<span>
					<b>Calming sounds</b>
					<small>Nature and noise profiles to soothe and settle</small>
				</span>
			</div>
			<div>
				<div className="
					bg-primary-10/40 rounded-full h-12 aspect-square
					text-center content-center
				">
					<Faders />
				</div>
				<span>
					<b>Shape the sound</b>
					<small>Adjust layers and filters to find what works</small>
				</span>
			</div>
		</section>
	);
}