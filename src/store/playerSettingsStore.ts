import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { FilterMode, NoiseMode } from '../types';

export type StemVolumes = [number, number, number, number];

let presetAnimationFrame: number | null = null;

function cancelPresetAnimation() {
	if (presetAnimationFrame !== null) {
		cancelAnimationFrame(presetAnimationFrame);
		presetAnimationFrame = null;
	}
}

const BLEND_PRESETS: Array<{
	volumes: StemVolumes;
	activeFilter: FilterMode;
	noiseVolume: number;
	activeNoise: NoiseMode;
}> = [
	{ volumes: [-11, -11, -11, -11], activeFilter: 'gentle', noiseVolume: -45, activeNoise: 'white' },
	{ volumes: [-32, -16, -17, -6], activeFilter: 'warm', noiseVolume: -31, activeNoise: 'brown' },
	{ volumes: [-11, -60, -60, -6], activeFilter: 'warm', noiseVolume: -27, activeNoise: 'white' },
	{ volumes: [-60, -9, -60, -6], activeFilter: 'deep', noiseVolume: -23, activeNoise: 'brown' },
	{ volumes: [-60, -9, -60, -6], activeFilter: 'deep', noiseVolume: -30, activeNoise: 'brown' },
];

interface PersistedPlayerSettings {
	volumes: StemVolumes;
	isLooping: boolean;
	activeFilter: FilterMode;
	activeNoise: NoiseMode;
	noiseVolume: number;
}

interface PlayerSettingsStore extends PersistedPlayerSettings {
	setStemVolume: (index: number, volume: number) => void;
	setLooping: (isLooping: boolean) => void;
	setActiveFilter: (activeFilter: FilterMode) => void;
	setActiveNoise: (activeNoise: NoiseMode) => void;
	setNoiseVolume: (noiseVolume: number) => void;
	applyBlendPreset: (blendIndex: number) => void;
	animateBlendPreset: (blendIndex: number) => void;
}

const DEFAULT_SETTINGS: PersistedPlayerSettings = {
	volumes: [0, 0, 0, 0],
	isLooping: false,
	activeFilter: 'off',
	activeNoise: 'pink',
	noiseVolume: -60,
};

// Keep all slider values inside the supported decibel range, with a safe fallback for invalid input.
const clampDecibels = (value: number) => Number.isFinite(value)
	? Math.max(-60, Math.min(6, value))
	: 0;
const clampNoiseDecibels = (value: number) => Number.isFinite(value)
	? Math.max(-60, Math.min(-20, value))
	: -60;

function normalizeSettings(value: unknown): PersistedPlayerSettings {
	// Validate saved browser data before it enters the store; older or malformed values may be incomplete.
	if (!value || typeof value !== 'object')
		return DEFAULT_SETTINGS;

	const saved = value as Partial<PersistedPlayerSettings>;
	const volumes = Array.isArray(saved.volumes) && saved.volumes.length === 4
		? saved.volumes.map(volume =>
			typeof volume === 'number' && Number.isFinite(volume) ? clampDecibels(volume) : 0
		) as StemVolumes
		: DEFAULT_SETTINGS.volumes;
	const validFilters: FilterMode[] = ['off', 'gentle', 'warm', 'deep'];
	const validNoiseModes: NoiseMode[] = ['off', 'white', 'pink', 'brown'];

	return {
		volumes,
		isLooping: typeof saved.isLooping === 'boolean' ? saved.isLooping : DEFAULT_SETTINGS.isLooping,
		activeFilter: validFilters.includes(saved.activeFilter as FilterMode)
			? saved.activeFilter as FilterMode
			: DEFAULT_SETTINGS.activeFilter,
		activeNoise: validNoiseModes.includes(saved.activeNoise as NoiseMode)
			? saved.activeNoise as NoiseMode
			: DEFAULT_SETTINGS.activeNoise,
		noiseVolume: typeof saved.noiseVolume === 'number' && Number.isFinite(saved.noiseVolume)
			? clampNoiseDecibels(saved.noiseVolume)
			: DEFAULT_SETTINGS.noiseVolume,
	};
}

export const usePlayerSettingsStore = create<PlayerSettingsStore>()(
	persist(
		(set, get) => ({
			...DEFAULT_SETTINGS,
			setStemVolume: (index, volume) => {
				cancelPresetAnimation();
				set(state => {
				if (!Number.isInteger(index) || index < 0 || index >= state.volumes.length)
					return state;

				const volumes = [...state.volumes] as StemVolumes;
				volumes[index] = clampDecibels(volume);
				return { volumes };
				});
			},
			setLooping: isLooping => set({ isLooping }),
			setActiveFilter: activeFilter => set({ activeFilter }),
			setActiveNoise: activeNoise => set({ activeNoise }),
			setNoiseVolume: noiseVolume => {
				cancelPresetAnimation();
				set({ noiseVolume: clampNoiseDecibels(noiseVolume) });
			},
			applyBlendPreset: blendIndex => {
				cancelPresetAnimation();
				if (!Number.isInteger(blendIndex) || blendIndex < 0 || blendIndex >= BLEND_PRESETS.length)
					return;
				set(BLEND_PRESETS[blendIndex]);
			},
			animateBlendPreset: blendIndex => {
				if (!Number.isInteger(blendIndex) || blendIndex < 0 || blendIndex >= BLEND_PRESETS.length)
					return;

				cancelPresetAnimation();
				const preset = BLEND_PRESETS[blendIndex];
				const start = get();
				set({ activeFilter: preset.activeFilter, activeNoise: preset.activeNoise });

				const duration = 1200;
				let startTime: number | undefined;
				const animate = (time: number) => {
					startTime ??= time;
					const progress = Math.min((time - startTime) / duration, 1);
					const eased = 1 - Math.pow(1 - progress, 3);
					const volumes = start.volumes.map((value, index) =>
						value + (preset.volumes[index] - value) * eased
					) as StemVolumes;
					const noiseVolume = start.noiseVolume + (preset.noiseVolume - start.noiseVolume) * eased;
					set({ volumes, noiseVolume });

					if (progress < 1)
						presetAnimationFrame = requestAnimationFrame(animate);
					else
						presetAnimationFrame = null;
				};
				presetAnimationFrame = requestAnimationFrame(animate);
			},
		}),
		{
			name: 'dreamkeeper-player-settings',
			version: 1,
			storage: createJSONStorage(() => localStorage),
			partialize: state => ({
				// Persist only user settings; action functions are recreated when the store initializes.
				volumes: state.volumes,
				isLooping: state.isLooping,
				activeFilter: state.activeFilter,
				activeNoise: state.activeNoise,
				noiseVolume: state.noiseVolume,
			}),
			merge: (persistedState, currentState) => ({
				...currentState,
				...normalizeSettings(persistedState),
			}),
			migrate: persistedState => normalizeSettings(persistedState),
		},
	),
);
