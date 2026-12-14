---
title: Audio BPM Detector
summary: A browser tempo tool redesigned to feel warmer and more human, built around a vintage cassette and a swinging metronome.
order: 2
stack: [JavaScript, Web Audio API, Vite, Vercel Functions]
source: https://github.com/splinter7/bpm-detector-redesign
live: https://bpm-detector-redesign.vercel.app/
year: 2026
role: Designer / director
---

## Overview

Drop in an audio file and get its tempo in beats per minute. Then you can check it for yourself: play the track, watch the metronome swing along and see the beats marked on the waveform. Analysis runs in the browser by default, so your files are never uploaded. The same detection code also powers an optional server endpoint and a CLI.

See the before and after: [the original version](https://frontend-audio-processor.vercel.app/) → [the redesign](https://bpm-detector-redesign.vercel.app/).

## The challenge

The previous UI wasn't necessarily bad, but it felt dark and a bit lifeless. Detecting the BPM of a file in the browser isn't an exciting feature on its own, so I wanted the UI to make the experience worthwhile.

There was also a problem under the hood. When I tested it with a 124 BPM click track, the detector reported 165.

## Approach

My first thought was to make it warmer and more interactive, and to play on something vintage and maybe a little more relatable. I wanted it to have a human feel, with more polish and less of the mechanical quality that's hard to connect with. That led to a cassette with a metronome beside it.

I also used this as a chance to put my design pipeline to work. It helped me create a consistent colour theme and a set of reusable design elements, which cut down on drift as the design evolved. Cobalt is for things you can act on, rust marks the beat, and handwritten type only appears on the cassette label, where the filename goes.

## Design decisions

**Line drawing.** I wanted to make the UI more relatable and feel much warmer. I had an illustration of a cassette tape that I'd generated in Midjourney, so I wanted to use it as the base of my design. What says relatable or vintage more than a pencil-style drawing of a cassette tape? :) I wanted the design to have a subtle charm about it.

**Side by side, with a docked player.** Even though the cassette is a big part of the design, the point of the app is beat detection. I needed to balance the cassette as my centrepiece with that core feature, so I placed the metronome side by side with the cassette and gave it a darker colour for visual weight. A slim player bar, modelled on another app I'm working on, sits underneath.

**More than eye candy.** Making the cassette a drop zone for file uploads was nice, but I wanted it to be more than just eye candy, so I added some animation and interaction to make it feel like the centrepiece it is. The metronome is there for the practical purpose of visualizing the beat detection.

**Fix the number before styling it.** The detector initially processed audio at a lower quality to make it faster, but the tempo calculator was using the wrong speed setting. This caused it to misread the timing of the music. Once the settings were corrected, it became much more accurate. Tests now confirm that it can identify songs at 120 and 124 BPM with an accuracy of within 1 BPM.

## Outcome

It took a couple of iterations to get there, but the final result captures exactly the look and feel I was after. What started as a simple utility now feels warmer and more relatable, and the number it gives you is something you can verify in three ways: by ear, by eye, and through testing.
