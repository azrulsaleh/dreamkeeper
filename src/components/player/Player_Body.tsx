import Loop from './body/Loop'
import { Volume_Stems, Volume_Noise } from './body/Volume'
import Filter from './body/Filter'
import NoiseType from './body/NoiseType'

function Player_Body() {
	// Place each settings control into its named area in the player grid.
	return (
		<div className='bento_body'>
			<div className='[grid-area:box-loop]'>
				<div className='grid-container px-5'>
					<div data-reveal className='child z-10 m-auto flex justify-center w-full -translate-y-2'>
						<Loop />
					</div>
				</div>
			</div>
			<div className='
				[grid-area:box-stemsVolume]
				flex flex-col gap-5 place-content-center mx-auto
			'>
					<Volume_Stems />
			</div>
			<div className='
				[grid-area:box-filters]
				px-8 max-[910px]:mx-auto
			'>
					<Filter />
			</div>
			<div className="
				[grid-area:box-split-v]
				w-px h-full
				bg-[linear-gradient(to_bottom,transparent,var(--color-main-light)_40%,var(--color-main-light)_60%,transparent)]
			"/>
			<div className="
				[grid-area:box-split-h]
				w-full h-px
				bg-[linear-gradient(to_right,transparent,var(--color-main-light)_40%,var(--color-main-light)_60%,transparent)]
			"/>
			<div className='[grid-area:box-noiseSpace]'/>
			<div className='
				[grid-area:box-noiseVolume]
				flex mx-auto
			'>
					<Volume_Noise />
			</div>
			<div className='
				[grid-area:box-noiseType]
				mx-auto
			'>
					<NoiseType />
			</div>
		</div>
	)
}

export default Player_Body;
