// @vitest-environment jsdom
import { act, cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { songs } from '../data/songs';

const toneMocks = vi.hoisted(() => {
	const transport = { state: 'stopped', seconds: 0, start: vi.fn(), pause: vi.fn(), stop: vi.fn() };
	const startAudio = vi.fn(async () => undefined);
	const rampMasterVolume = vi.fn();
	const createMediaElementSource = vi.fn(() => ({ connect: vi.fn() }));
	return { transport, startAudio, rampMasterVolume, createMediaElementSource };
});

class MockAudioElement extends EventTarget {
	preload = 'none';
	readyState = 4;
	currentTime = 0;
	paused = true;
	ended = false;
	currentSrc = '';
	src = '';
	play = vi.fn(async () => { this.paused = false; });
	pause = vi.fn(() => { this.paused = true; });
	load = vi.fn();
	removeAttribute = vi.fn((name: string) => { if (name === 'src') this.src = ''; });
}

const audioInstances: MockAudioElement[] = [];
const storage = new Map<string, string>();
const localStorageMock = {
	getItem: (key: string) => storage.get(key) ?? null,
	setItem: (key: string, value: string) => storage.set(key, value),
	removeItem: (key: string) => storage.delete(key),
	clear: () => storage.clear(),
};
let usePlayerSettingsStore: typeof import('../store/playerSettingsStore').usePlayerSettingsStore;
let usePlayerEngine: typeof import('./usePlayerEngine').usePlayerEngine;

vi.mock('tone', () => {
	class MockNode {
		gain = { rampTo: vi.fn() };
		frequency = { rampTo: vi.fn() };
		input = {};
		connect = vi.fn().mockReturnValue(this);
		toDestination = vi.fn().mockReturnValue(this);
		start = vi.fn().mockReturnValue(this);
		dispose = vi.fn();
	}
	return {
		Gain: MockNode,
		Filter: MockNode,
		Noise: class extends MockNode { type = 'pink'; },
		Destination: { volume: { value: 0, rampTo: toneMocks.rampMasterVolume } },
		getContext: () => ({ rawContext: { createMediaElementSource: toneMocks.createMediaElementSource } }),
		start: toneMocks.startAudio,
		dbToGain: (decibels: number) => decibels,
	};
});

const defaultSettings = {
	volumes: [0, 0, 0, 0] as [number, number, number, number],
	isLooping: false,
	activeFilter: 'off' as const,
	activeNoise: 'pink' as const,
	noiseVolume: -60,
};

describe('usePlayerEngine native audio playback', () => {
	beforeAll(async () => {
		vi.stubGlobal('localStorage', localStorageMock);
		({ usePlayerSettingsStore } = await import('../store/playerSettingsStore'));
		({ usePlayerEngine } = await import('./usePlayerEngine'));
	});

	beforeEach(() => {
		vi.clearAllMocks();
		storage.clear();
		audioInstances.length = 0;
		vi.stubGlobal('Audio', class extends MockAudioElement {
			constructor() { super(); audioInstances.push(this); }
		});
		vi.stubGlobal('requestAnimationFrame', () => 1);
		vi.stubGlobal('cancelAnimationFrame', vi.fn());
		usePlayerSettingsStore.setState(defaultSettings);
	});

	afterEach(() => {
		cleanup();
		vi.unstubAllGlobals();
	});

	it('waits for Play before creating and routing the four audio elements', async () => {
		const { result } = renderHook(() => usePlayerEngine());
		expect(result.current.currentSongLoaded).toBe(true);
		expect(audioInstances).toHaveLength(0);
		expect(toneMocks.startAudio).not.toHaveBeenCalled();

		await act(async () => result.current.handlePlay());

		expect(toneMocks.startAudio).toHaveBeenCalledOnce();
		expect(audioInstances).toHaveLength(4);
		expect(audioInstances.map(audio => audio.src)).toEqual(
			songs[result.current.currentSongIndex].stemPaths.map(path => `${import.meta.env.BASE_URL}${path}`),
		);
		expect(audioInstances.every(audio => audio.play.mock.calls.length === 1)).toBe(true);
		expect(toneMocks.createMediaElementSource).toHaveBeenCalledTimes(4);
		expect(result.current.transportState).toBe('started');
		expect(toneMocks.rampMasterVolume).toHaveBeenCalledWith(0, 0.24);
	});

	it('pauses, resumes and stops all stems together', async () => {
		const { result } = renderHook(() => usePlayerEngine());
		await act(async () => result.current.handlePlay());

		act(() => result.current.handlePause());
		await waitFor(() => expect(result.current.transportState).toBe('paused'));
		expect(audioInstances.every(audio => audio.paused)).toBe(true);

		await act(async () => result.current.handlePause());
		expect(result.current.transportState).toBe('started');
		expect(audioInstances.every(audio => !audio.paused)).toBe(true);

		act(() => result.current.handleStop());
		await waitFor(() => expect(result.current.transportState).toBe('stopped'));
		expect(audioInstances.every(audio => audio.currentTime === 0 && audio.paused)).toBe(true);
	});

	it('seeks all loaded stems to the same position and resumes after a drag', async () => {
		const { result } = renderHook(() => usePlayerEngine());
		await act(async () => result.current.handlePlay());

		act(() => {
			result.current.handleSeek(42, true);
			result.current.handleSeek(42, false);
		});

		expect(audioInstances.map(audio => audio.currentTime)).toEqual([42, 42, 42, 42]);
		expect(result.current.currentTime).toBe(42);
		await waitFor(() => expect(result.current.transportState).toBe('started'));
		expect(audioInstances.every(audio => !audio.paused)).toBe(true);
	});

	it('does not create media sources again when resuming the same track', async () => {
		const { result } = renderHook(() => usePlayerEngine());
		await act(async () => result.current.handlePlay());
		act(() => result.current.handlePause());
		await waitFor(() => expect(result.current.transportState).toBe('paused'));
		await act(async () => result.current.handlePause());

		expect(toneMocks.createMediaElementSource).toHaveBeenCalledTimes(4);
		expect(audioInstances).toHaveLength(4);
	});
});
