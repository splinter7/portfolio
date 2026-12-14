---
title: Audio BPM Detector
summary: A tempo tool redesigned with my AI UI pipeline — starting from the generic dark-and-neon direction the pipeline generated, then directed by hand to a line-drawn cassette and metronome that match my portfolio.
order: 2
stack: [JavaScript, Web Audio API, Vite, Vercel Functions]
source: https://github.com/splinter7/bpm-detector-redesign
live: https://bpm-detector-redesign.vercel.app/
year: 2026
role: Designer / director
---

## Overview

Drop in an audio file and get its tempo in beats per minute — then check it by ear and eye: play the track, watch a metronome needle swing on the detected beats, and see those beats marked on the waveform. Analysis runs in the browser by default, so files are never uploaded; the same detection code also powers an optional server endpoint and a CLI.

This project is also a record of how I work with AI design tools. The first direction my pipeline generated was competent and generic. The shipped design is what happened after I directed it.

See the before and after: [the original version](https://frontend-audio-processor.vercel.app/) → [the redesign](https://bpm-detector-redesign.vercel.app/).

## The challenge

The original tool worked but looked like everything else: a dark card, a circular visualizer, and the BPM — the whole point of the tool — set small. When I ran it through my UI pipeline, the generated design system proposed more of the same: a dark OLED theme, indigo and play-green, display type, and a feature-showcase page pattern. For a single-job utility, that is decoration in search of a product.

There was a correctness problem too. Testing with a synthetic 124 BPM click track, the detector reported 165.

## Approach

I kept the generated design system in the repo as background and wrote a `DESIGN.md` that overrides it wherever they differ. The cassette follows an illustration of mine — clear shell, low label across the reels, finely wound pale tape — drawn in ink on clean paper to match my portfolio. The metronome and a large tabular number are the result. Cobalt marks action and liveness; rust marks the beat; handwritten type appears only on the cassette label, where the filename is written.

Every readout shows real data: length, decoded sample rate, channels, beats found. No decorative serial numbers, no fake labels, no staged progress percentages — progress is real or indeterminate.

## Design decisions

**Line drawing over quieter or louder directions.** “Quiet signal” lost the charm of the reference illustration; “Mixtape print” was less light and airy than the portfolio. The chosen direction keeps the cassette as the largest object on the page.

**Side by side, with a docked player.** A single column put the BPM below the fold; a floating player looked disconnected; a two-row player made the page bigger than the job. The cassette and tempo panel sit side by side, with one slim player bar — modelled on my playlist app — carrying transport, waveform with beat dots, volume, and replace.

**Motion that obeys the object.** Tape winds from the left reel to the right as the track plays, including when seeking, conserving tape area rather than radius. The reels turn at a constant speed — the take-up reel faster — and deliberately do not scale with BPM. The needle does the tempo work, swinging on the detected beat grid; ½ and 2× move the number, needle, markers, and optional click track together. With `prefers-reduced-motion`, reels and needle stop but playback continues.

**Fix the number before styling it.** The detector downsamples audio to about 11 kHz for speed, but the tempo library's defaults assume 44.1 kHz, so its timing constants described the wrong durations. Scaling them to the effective sample rate fixed the skew, and tests now pin 120 and 124 BPM click tracks at 44.1 kHz and 48 kHz to within 1 BPM.

**Private by default.** Files are analysed in the browser. Server analysis is opt-in, capped at 4 MB, and the UI says plainly when waveform and beat markers aren't available from that path.

## Outcome

A small tool with a point of view: my illustration as the player, a metronome as the result, and a number you can verify by ear, eye, and test. The generic generated direction is still in the repo — the difference between it and the shipped design is the human direction: choosing, rejecting, and setting rules the agents then worked within.
