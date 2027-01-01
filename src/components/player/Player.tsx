import Player_Header from './Player_Header';
import Player_Body from './Player_Body';
import Loading from './overlay/Loading';
import type { PlayerEngine } from '../../hooks/usePlayerEngine';

function formatTime(seconds: number) {
	// Keep the display stable for zero, negative, or fractional transport times.
	if (!seconds)
		return '0:00';

	const totalSeconds = Math.max(0, seconds);
	const minutes = Math.floor(totalSeconds / 60);
	const remainder = Math.floor(totalSeconds % 60);
	return `${minutes}:${String(remainder).padStart(2, '0')}`;
}

function Player(engine: PlayerEngine) {
	const {
		currentSong,
		currentSongIndex,
		currentSongLoaded,
		currentTime,
		transportState,
		loadingError,
		wavesurferRef,
		handlePlay,
		handlePause,
		handleStop,
		handleSeek,
		retryLoading,
	} = engine;

	// The header is remounted per track so its waveform instance uses that track's peaks.
	return (
		<div className='player relative'>
			<Player_Header
				key={currentSongIndex}
				wavesurferRef={wavesurferRef}
				transportState={transportState}
				handlePlay={handlePlay}
				handlePause={handlePause}
				handleStop={handleStop}
				handleSeek={handleSeek}
				title={currentSong.title}
				currentTime={currentTime}
				formatTime={formatTime}
				duration={currentSong.duration}
				waveformPeaks={currentSong.waveformPeaks}
			/>
			<Player_Body />
			{/* Keep the player covered until its audio is ready or retry is available. */}
			{!currentSongLoaded && (
				<div className="_loading absolute z-10 top-0 left-0 w-full h-full rounded-xl">
					<Loading error={loadingError} onRetry={retryLoading} />
				</div>
			)}
		</div>
	);
}

export default Player;
