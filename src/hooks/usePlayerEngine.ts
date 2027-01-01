import { useCallback, useEffect, useRef, useState } from 'react';
import type * as ToneModule from 'tone';
import WaveSurfer from 'wavesurfer.js';
import { songs } from '../data/songs';
import { usePlayerSettingsStore } from '../store/playerSettingsStore';
import type { NoiseColor, TransportState } from '../types';

function shuffleTrackIndexes() {
	const indexes = songs.map((_, index) => index);
	for (let index = indexes.length - 1; index > 0; index--) {
		const swapIndex = Math.floor(Math.random() * (index + 1));
		[indexes[index], indexes[swapIndex]] = [indexes[swapIndex], indexes[index]];
	}
	return indexes;
}

const fadeTime = 0.24;
const syncIntervalMs = 500;
const maxDriftSeconds = 0.08;

export function usePlayerEngine() {
	const [playOrder] = useState<number[]>(shuffleTrackIndexes);
	const [currentSongIndex, setCurrentSongIndex] = useState(playOrder[0] ?? 0);
	const currentSongIndexRef = useRef(currentSongIndex);
	const [currentTime, setCurrentTime] = useState(0);
	const currentTimeRef = useRef(0);
	const [transportState, setTransportState] = useState<TransportState>('stopped');
	const [currentSongLoaded, setCurrentSongLoaded] = useState(true);
	const [loadingError, setLoadingError] = useState<string | null>(null);
	const volumes = usePlayerSettingsStore(state => state.volumes);
	const activeFilter = usePlayerSettingsStore(state => state.activeFilter);
	const activeNoise = usePlayerSettingsStore(state => state.activeNoise);
	const noiseVolume = usePlayerSettingsStore(state => state.noiseVolume);

	const audioElementsRef = useRef<HTMLAudioElement[]>([]);
	const toneRef = useRef<typeof ToneModule | null>(null);
	const mediaSourcesRef = useRef<MediaElementAudioSourceNode[]>([]);
	const fadersRef = useRef<ToneModule.Gain[]>([]);
	const filterRef = useRef<ToneModule.Filter | null>(null);
	const noiseRef = useRef<ToneModule.Noise | null>(null);
	const noiseFaderRef = useRef<ToneModule.Gain | null>(null);
	const noiseTypeSwitchTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const isNoiseTypeSwitching = useRef(false);
	const graphReadyRef = useRef(false);
	const loadedIndexRef = useRef<number | null>(null);
	const wasPlayingBeforeDrag = useRef(false);
	const isSeekingRef = useRef(false);
	const isBufferingRef = useRef(false);
	const stopTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const wavesurferRef = useRef<WaveSurfer | null>(null);
	const currentSong = songs[currentSongIndex];

	const createAudioElements = useCallback(() => {
		if (audioElementsRef.current.length)
			return audioElementsRef.current;

		const elements = Array.from({ length: 4 }, () => {
			const audio = new Audio();
			audio.preload = 'none';
			audioElementsRef.current.push(audio);
			return audio;
		});
		return elements;
	}, []);

	const createAudioGraph = useCallback((elements: HTMLAudioElement[], Tone: typeof ToneModule) => {
		if (graphReadyRef.current)
			return;

		const settings = usePlayerSettingsStore.getState();
		const frequencyByMode = { gentle: 3000, warm: 1000, deep: 400, off: 20000 };
		const masterFilter = new Tone.Filter({
			type: 'lowpass',
			frequency: frequencyByMode[settings.activeFilter],
			rolloff: -24,
		}).toDestination();
		filterRef.current = masterFilter;
		const faders: ToneModule.Gain[] = [];

		elements.forEach((element, index) => {
			const source = (Tone.getContext().rawContext as AudioContext).createMediaElementSource(element);
			const gain = new Tone.Gain(Tone.dbToGain(settings.volumes[index] ?? 0)).connect(masterFilter);
			source.connect(gain.input);
			mediaSourcesRef.current.push(source);
			faders.push(gain);
		});
		fadersRef.current = faders;

		const noiseFader = new Tone.Gain(0).connect(masterFilter);
		const noise = new Tone.Noise(settings.activeNoise === 'off' ? 'pink' : settings.activeNoise)
			.connect(noiseFader)
			.start();
		noiseRef.current = noise;
		noiseFaderRef.current = noiseFader;
		graphReadyRef.current = true;
	}, []);

	const waitForCanPlay = useCallback((elements: HTMLAudioElement[]) => Promise.all(elements.map(element => {
		if (element.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA)
			return Promise.resolve();

		return new Promise<void>((resolve, reject) => {
			const cleanup = () => {
				element.removeEventListener('canplay', onCanPlay);
				element.removeEventListener('error', onError);
			};
			const onCanPlay = () => { cleanup(); resolve(); };
			const onError = () => { cleanup(); reject(new Error(`Audio failed to load: ${element.currentSrc}`)); };
			element.addEventListener('canplay', onCanPlay, { once: true });
			element.addEventListener('error', onError, { once: true });
			element.load();
		});
	})), []);

	const setSongIndex = useCallback((index: number) => {
		currentSongIndexRef.current = index;
		setCurrentSongIndex(index);
		currentTimeRef.current = 0;
		setCurrentTime(0);
		wavesurferRef.current?.setTime(0);
	}, []);

	const loadSong = useCallback(async (index: number, seekTime: number, Tone: typeof ToneModule) => {
		const song = songs[index];
		const elements = createAudioElements();
		setCurrentSongLoaded(false);
		setLoadingError(null);
		elements.forEach((element, stemIndex) => {
			element.pause();
			const source = `${import.meta.env.BASE_URL}${song.stemPaths[stemIndex]}`;
			if (element.src !== new URL(source, window.location.href).href) {
				element.src = source;
				element.preload = 'auto';
			}
		});

		try {
			await waitForCanPlay(elements);
			if (currentSongIndexRef.current !== index)
				return elements;
			createAudioGraph(elements, Tone);
			loadedIndexRef.current = index;
			elements.forEach(element => { element.currentTime = Math.min(seekTime, song.duration); });
			currentTimeRef.current = Math.min(seekTime, song.duration);
			setCurrentSongLoaded(true);
			return elements;
		} catch (error) {
			console.error('Audio load failed:', error);
			if (currentSongIndexRef.current === index) {
				setLoadingError('Audio could not be loaded. Check your connection and try again.');
				setCurrentSongLoaded(false);
			}
			throw error;
		}
	}, [createAudioElements, createAudioGraph, waitForCanPlay]);

	const handlePlay = useCallback(async () => {
		const Tone = toneRef.current ?? await import('tone');
		toneRef.current = Tone;
		await Tone.start();
		const index = currentSongIndexRef.current;
		const song = songs[index];
		let elements = audioElementsRef.current;
		if (!elements.length || loadedIndexRef.current !== index) {
			try {
				elements = await loadSong(index, currentTimeRef.current, Tone);
			} catch {
				return;
			}
		}

		if (currentSongIndexRef.current !== index)
			return;
		const time = elements[0]?.currentTime ?? currentTime;
		if (time >= song.duration - 0.05) {
			elements.forEach(element => { element.currentTime = 0; });
			currentTimeRef.current = 0;
			setCurrentTime(0);
		}
		elements.forEach(element => { element.currentTime = elements[0].currentTime; });
		Tone.Destination.volume.value = -Infinity;
		try {
			await Promise.all(elements.map(element => element.play()));
			setTransportState('started');
			Tone.Destination.volume.rampTo(0, fadeTime);
			const settings = usePlayerSettingsStore.getState();
			if (settings.activeNoise !== 'off')
				noiseFaderRef.current?.gain.rampTo(Tone.dbToGain(settings.noiseVolume), fadeTime);
		} catch (error) {
			console.error('Audio playback failed:', error);
			setLoadingError('Audio playback could not start. Press play to try again.');
			setTransportState('paused');
		}
	}, [currentTime, loadSong]);

	const handleStop = useCallback(() => {
		toneRef.current?.Destination.volume.rampTo(-Infinity, fadeTime);
		if (stopTimeoutRef.current)
			clearTimeout(stopTimeoutRef.current);
		stopTimeoutRef.current = setTimeout(() => {
			audioElementsRef.current.forEach(element => {
				element.pause();
				try { element.currentTime = 0; } catch { /* The source may still be loading. */ }
			});
			setTransportState('stopped');
			setCurrentTime(0);
			currentTimeRef.current = 0;
			wavesurferRef.current?.setTime(0);
			stopTimeoutRef.current = null;
		}, 50);
	}, []);

	const handleNextTrack = useCallback(() => {
		if (usePlayerSettingsStore.getState().isLooping) {
			audioElementsRef.current.forEach(element => { element.currentTime = 0; });
			currentTimeRef.current = 0;
			setCurrentTime(0);
			void handlePlay();
			return;
		}

		const nextOrderIndex = playOrder.indexOf(currentSongIndexRef.current) + 1;
		if (nextOrderIndex < playOrder.length) {
			setSongIndex(playOrder[nextOrderIndex]);
			void handlePlay();
		} else {
			setSongIndex(playOrder[0]);
			handleStop();
		}
	}, [handlePlay, handleStop, playOrder, setSongIndex]);

	const handlePause = useCallback(() => {
		if (transportState === 'started') {
			toneRef.current?.Destination.volume.rampTo(-Infinity, fadeTime);
			window.setTimeout(() => {
				audioElementsRef.current.forEach(element => element.pause());
				setTransportState('paused');
			}, 50);
		} else if (transportState === 'paused') {
			void handlePlay();
		}
	}, [handlePlay, transportState]);

	const handleSeek = useCallback((time: number, isDragging: boolean) => {
		if (!Number.isFinite(time) || time < 0)
			return;
		const duration = songs[currentSongIndexRef.current].duration;
		const seekTime = Math.min(time, duration);
		const elements = audioElementsRef.current;

		if (isDragging) {
			if (!isSeekingRef.current) {
				isSeekingRef.current = true;
				wasPlayingBeforeDrag.current = transportState === 'started';
				if (wasPlayingBeforeDrag.current) {
					toneRef.current?.Destination.volume.rampTo(-Infinity, fadeTime);
					elements.forEach(element => element.pause());
					setTransportState('paused');
				}
			}
			setCurrentTime(Math.min(seekTime, duration - 0.05));
			wavesurferRef.current?.setTime(Math.min(seekTime, duration - 0.05));
			return;
		}

		isSeekingRef.current = false;
		if (wasPlayingBeforeDrag.current && seekTime >= duration - 0.05) {
			wasPlayingBeforeDrag.current = false;
			handleNextTrack();
			return;
		}
		const targetTime = Math.min(seekTime, duration - 0.05);
		elements.forEach(element => { element.currentTime = targetTime; });
		setCurrentTime(targetTime);
		currentTimeRef.current = targetTime;
		wavesurferRef.current?.setTime(targetTime);
		if (wasPlayingBeforeDrag.current) {
			wasPlayingBeforeDrag.current = false;
			void handlePlay();
		}
	}, [handleNextTrack, handlePlay, transportState]);

	useEffect(() => {
		const Tone = toneRef.current;
		if (!Tone)
			return;
		if (!fadersRef.current.length)
			return;
		fadersRef.current.forEach((fader, index) => fader.gain.rampTo(Tone.dbToGain(volumes[index]), fadeTime));
	}, [volumes]);

	useEffect(() => {
		const Tone = toneRef.current;
		if (!Tone)
			return;
		const filter = filterRef.current;
		if (!filter)
			return;
		const frequencyByMode = { gentle: 3000, warm: 1000, deep: 400, off: 20000 } satisfies Record<typeof activeFilter, number>;
		filter.frequency.rampTo(frequencyByMode[activeFilter], fadeTime);
	}, [activeFilter]);

	useEffect(() => {
		const Tone = toneRef.current;
		if (!Tone)
			return;
		const noise = noiseRef.current;
		const noiseFader = noiseFaderRef.current;
		if (!noise || !noiseFader)
			return;
		if (noiseTypeSwitchTimeoutRef.current) {
			clearTimeout(noiseTypeSwitchTimeoutRef.current);
			noiseTypeSwitchTimeoutRef.current = null;
		}
		if (activeNoise === 'off') {
			isNoiseTypeSwitching.current = false;
			noiseFader.gain.rampTo(0, fadeTime);
			return;
		}
		if (transportState !== 'started') {
			isNoiseTypeSwitching.current = false;
			noise.type = activeNoise as NoiseColor;
			noiseFader.gain.rampTo(0, fadeTime);
			return;
		}
		if (noise.type !== activeNoise) {
			isNoiseTypeSwitching.current = true;
			noiseFader.gain.rampTo(0, fadeTime);
			noiseTypeSwitchTimeoutRef.current = setTimeout(() => {
				noiseTypeSwitchTimeoutRef.current = null;
				const settings = usePlayerSettingsStore.getState();
				const currentNoise = noiseRef.current;
				const currentFader = noiseFaderRef.current;
				if (currentNoise && currentFader && settings.activeNoise !== 'off') {
					currentNoise.type = settings.activeNoise as NoiseColor;
					currentFader.gain.rampTo(Tone.dbToGain(settings.noiseVolume), fadeTime);
				}
				isNoiseTypeSwitching.current = false;
			}, fadeTime * 1000 + 10);
			return;
		}
		if (!isNoiseTypeSwitching.current)
			noiseFader.gain.rampTo(Tone.dbToGain(noiseVolume), fadeTime);
	}, [activeNoise, noiseVolume, transportState]);

	useEffect(() => {
		if (transportState !== 'started')
			return;
		let animationFrame = 0;
		let lastSync = 0;
		const correctStemDrift = !window.matchMedia?.('(pointer: coarse)').matches;
		const sync = (now: number) => {
			const elements = audioElementsRef.current;
			const master = elements[0];
			if (master && !isSeekingRef.current && transportState === 'started') {
				setCurrentTime(master.currentTime);
				currentTimeRef.current = master.currentTime;
				wavesurferRef.current?.setTime(master.currentTime);
				if (correctStemDrift && now - lastSync >= syncIntervalMs) {
					lastSync = now;
					elements.slice(1).forEach(element => {
						if (Math.abs(element.currentTime - master.currentTime) > maxDriftSeconds)
							element.currentTime = master.currentTime;
					});
				}
			}
			animationFrame = requestAnimationFrame(sync);
		};
		animationFrame = requestAnimationFrame(sync);
		return () => cancelAnimationFrame(animationFrame);
	}, [transportState]);

	useEffect(() => {
		const elements = audioElementsRef.current;
		if (!elements.length)
			return;
		const onWaiting = () => {
			if (transportState !== 'started' || isBufferingRef.current || isSeekingRef.current)
				return;
			isBufferingRef.current = true;
			toneRef.current?.Destination.volume.rampTo(-Infinity, fadeTime);
			elements.forEach(element => element.pause());
			setTransportState('paused');
		};
		const onCanPlay = () => {
			if (!isBufferingRef.current || !elements.every(element => element.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA))
				return;
			isBufferingRef.current = false;
			const position = elements[0].currentTime;
			elements.forEach(element => { element.currentTime = position; });
			void Promise.all(elements.map(element => element.play())).then(() => {
				setTransportState('started');
				toneRef.current?.Destination.volume.rampTo(0, fadeTime);
			}).catch(error => {
				console.error('Audio playback could not resume after buffering:', error);
			});
		};
		const onEnded = () => {
			if (elements[0]?.ended)
				handleNextTrack();
		};
		elements.forEach(element => {
			element.addEventListener('waiting', onWaiting);
			element.addEventListener('stalled', onWaiting);
			element.addEventListener('canplay', onCanPlay);
		});
		elements[0].addEventListener('ended', onEnded);
		return () => {
			elements.forEach(element => {
				element.removeEventListener('waiting', onWaiting);
				element.removeEventListener('stalled', onWaiting);
				element.removeEventListener('canplay', onCanPlay);
			});
			elements[0]?.removeEventListener('ended', onEnded);
		};
	}, [currentSongLoaded, handleNextTrack, transportState]);

	useEffect(() => () => {
		if (stopTimeoutRef.current)
			clearTimeout(stopTimeoutRef.current);
		if (noiseTypeSwitchTimeoutRef.current)
			clearTimeout(noiseTypeSwitchTimeoutRef.current);
		audioElementsRef.current.forEach(element => {
			element.pause();
			element.removeAttribute('src');
			element.load();
		});
		fadersRef.current.forEach(fader => fader.dispose());
		filterRef.current?.dispose();
		noiseRef.current?.dispose();
		noiseFaderRef.current?.dispose();
		mediaSourcesRef.current = [];
	}, []);

	const retryLoading = useCallback(() => {
		setLoadingError(null);
		loadedIndexRef.current = null;
		void handlePlay();
	}, [handlePlay]);

	return {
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
	};
}

export type PlayerEngine = ReturnType<typeof usePlayerEngine>;
