import math
import os
import struct
import wave

SAMPLE_RATE = 44100
DURATION_SEC = 45.0
BPM = 120.0
BEAT_SEC = 60.0 / BPM  # 0.5s per beat

# Warm major-9th progression (Fmaj9 -> Dm9 -> Bbmaj7 -> C6)
CHORDS = [
    [174.61, 220.00, 261.63, 329.63, 392.00],  # Fmaj9
    [146.83, 220.00, 261.63, 329.63, 349.23],  # Dm9
    [116.54, 174.61, 220.00, 293.66, 349.23],  # Bbmaj7
    [130.81, 196.00, 220.00, 261.63, 329.63],  # C6
]

BASS_NOTES = [87.31, 73.42, 58.27, 65.41]  # F2, D2, Bb1, C2


def soft_clip(x: float) -> float:
    return math.tanh(x)


def main() -> None:
    out_dir = os.path.join("public", "audio", "ordernflow")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "theme.wav")

    total_samples = int(SAMPLE_RATE * DURATION_SEC)
    frames = bytearray()

    for i in range(total_samples):
        t = i / SAMPLE_RATE
        beat_pos = t / BEAT_SEC
        beat_idx = int(beat_pos)
        beat_frac = beat_pos - beat_idx
        bar_idx = (beat_idx // 4) % len(CHORDS)

        # 1. Warm Rhodes-like pad
        chord = CHORDS[bar_idx]
        pad = 0.0
        for freq in chord:
            pad += math.sin(2.0 * math.pi * freq * t) * 0.08
            pad += math.sin(2.0 * math.pi * freq * 2.0 * t) * 0.015

        # 2. Gentle marimba/pluck arpeggio on eighth notes
        eighth_pos = t / (BEAT_SEC * 0.5)
        eighth_idx = int(eighth_pos)
        eighth_frac = eighth_pos - eighth_idx
        arp_freq = chord[eighth_idx % len(chord)] * 2.0
        arp_env = math.exp(-eighth_frac * 9.0)
        arp = (
            math.sin(2.0 * math.pi * arp_freq * t) * 0.14
            + math.sin(2.0 * math.pi * arp_freq * 3.0 * t) * 0.02
        ) * arp_env

        # 3. Warm sub-bass on beats 1 and 3
        bass_freq = BASS_NOTES[bar_idx]
        bass_env = math.exp(-((beat_pos % 2.0) * 3.2))
        bass = math.sin(2.0 * math.pi * bass_freq * t) * 0.22 * bass_env

        # 4. Soft kick on beats 0 and 2
        kick = 0.0
        if beat_idx % 2 == 0 and beat_frac < 0.25:
            k_env = math.exp(-beat_frac * 24.0)
            k_freq = 52.0 + 95.0 * math.exp(-beat_frac * 38.0)
            kick = math.sin(2.0 * math.pi * k_freq * beat_frac) * 0.28 * k_env

        # 5. Crisp shaker on off-beats
        hat = 0.0
        if eighth_idx % 2 == 1 and eighth_frac < 0.12:
            h_env = math.exp(-eighth_frac * 35.0)
            # Deterministic pseudo-noise via high-frequency sines
            hat = (
                math.sin(2.0 * math.pi * 6420.0 * t)
                * math.sin(2.0 * math.pi * 9130.0 * t)
                * 0.06
                * h_env
            )

        # Master fade in (0.6s) and fade out (1.8s)
        fade_in = min(1.0, t / 0.6)
        fade_out = min(1.0, max(0.0, (DURATION_SEC - t) / 1.8))
        mix = soft_clip((pad + arp + bass + kick + hat) * fade_in * fade_out * 0.85)
        sample_int = max(-32767, min(32767, int(mix * 32767)))
        frames.extend(struct.pack("<h", sample_int))

    with wave.open(out_path, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(frames)

    print(f"Generated {out_path} ({DURATION_SEC}s @ {BPM} BPM)")


if __name__ == "__main__":
    main()
