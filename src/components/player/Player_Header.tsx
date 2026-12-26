import { useRef } from 'react';
import type { KeyboardEvent, RefObject, SyntheticEvent } from 'react';
import WaveSurfer from 'wavesurfer.js';
import Transport from './header/Transport'
import Waveform from './header/Waveform'
import type { TransportState } from '../../types'

interface PlayerHeaderProps {
	wavesurferRef: RefObject<WaveSurfer | null>;
	waveformPeaks: number[];
	handlePlay: () => void | Promise<void>;
	handlePause: () => void;
	handleStop: () => void;
	handleSeek: (time: number, isDragging: boolean) => void;
	duration: number;
	currentTime: number;
	formatTime: (seconds: number) => string;
	transportState: TransportState;
	title: string;
}

const Player_Header = ({
	wavesurferRef, waveformPeaks,
	handlePlay, handlePause, handleStop, handleSeek,
	duration, currentTime, formatTime,
	transportState, title
}: PlayerHeaderProps) => {
	const isDragging = useRef(false);
	const seekKeys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'];

	// Keep the slider's preview responsive while dragging, then finalize the seek on release.
	const onClickDown = (e: SyntheticEvent<HTMLInputElement>) => {
		isDragging.current = true;
		const time = parseFloat(e.currentTarget.value);
		handleSeek(time, true);
	};
	const onClickDrag = (e: SyntheticEvent<HTMLInputElement>) => {
		if (!isDragging.current)
			return;
		const time = parseFloat(e.currentTarget.value);
		handleSeek(time, true);
	};
	const onClickUp = (e: SyntheticEvent<HTMLInputElement>) => {
		if (!isDragging.current)
			return;
		isDragging.current = false;
		const time = parseFloat(e.currentTarget.value);
		handleSeek(time, false);
	};
	const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
		if (seekKeys.includes(e.key))
			onClickDown(e);
	};
	const onKeyUp = (e: KeyboardEvent<HTMLInputElement>) => {
		if (seekKeys.includes(e.key))
			onClickUp(e);
	};

	return (
		<div data-reveal className='flex flex-col gap-1 p-5 relative'>
			<div className='top'>
				<div className='
					place-content-center place-items-center gap-1
					px-3 leading-tight
					text-neutral-7
				'>
					<h3>Dreamkeeper</h3>
					<h4>Player</h4>
				</div>
				<div className="divide-v"/>
				<div className='
					flex flex-col gap-1 pl-3
					w-full place-content-center place-items-start
				'>
					<h3 className="text-neutral-7">{title}</h3>
					<h4 className='text-primary-12'>
						{formatTime(currentTime)} / {formatTime(duration)}
					</h4>
				</div>
				<Transport
					transportState={transportState}
					handlePlay={handlePlay}
					handlePause={handlePause}
					handleStop={handleStop}
				/>
			</div>
			<div className='mt-5'>
				<Waveform
					wavesurferRef={wavesurferRef}
					handleSeek={handleSeek}
					duration={duration}
					waveformPeaks={waveformPeaks}
				/>
			</div>
			<div className='
				flex place-content-center place-items-center gap-1
				w-full
			'>
				<div className='w-10 text-neutral-8'>
					<h4>{formatTime(currentTime)}</h4>
				</div>
				<div className='w-full flex place-items-center'>
					<input
						type="range"
						min={0}
						max={duration || 0}
						step={0.1}
						value={currentTime}
						aria-label={`Seek ${title}`}
						aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
						onMouseDown={onClickDown}
						onKeyDown={onKeyDown}
						onChange={onClickDrag}
						onMouseUp={onClickUp}
						onKeyUp={onKeyUp}
						className="_slider-h w-full cursor-pointer hover:opacity-80"
					/>
				</div>
			</div>
			<div className="divide-h"/>
		</div>
	)
};

export default Player_Header;
