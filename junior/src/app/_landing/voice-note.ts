// The sample voice note on the landing page: 7.3 seconds of a fictional lawyer,
// voiced with ElevenLabs. PEAKS is its waveform (64 bars, from ffmpeg) and WORDS
// are the word timings ElevenLabs returned: [word, start, end] in seconds.

export const PEAKS: number[] = [0.08, 0.194, 0.726, 0.89, 0.865, 0.643, 0.238, 0.525, 0.39, 0.133, 0.78, 0.544, 0.744, 0.402, 1.0, 0.968, 0.468, 0.813, 0.308, 0.959, 0.621, 0.247, 0.287, 0.435, 0.185, 0.237, 0.592, 0.757, 0.467, 0.462, 0.702, 0.659, 0.667, 0.629, 0.563, 0.315, 0.379, 0.364, 0.18, 0.08, 0.08, 0.08, 0.08, 0.08, 0.108, 0.411, 0.38, 0.794, 0.214, 0.968, 0.649, 0.745, 0.825, 0.868, 0.406, 0.613, 0.442, 0.409, 0.53, 0.447, 0.524, 0.364, 0.08, 0.08];

export const WORDS: [string, number, number][] = [["Something", 0.16, 0.48], ["I", 0.56, 0.72], ["keep", 0.8, 1.04], ["seeing", 1.12, 1.28], ["employers", 1.36, 1.84], ["get", 1.92, 2.08], ["wrong", 2.16, 2.56], ["is", 2.64, 2.88], ["how", 2.96, 3.12], ["they", 3.2, 3.28], ["handle", 3.44, 3.6], ["probation.", 3.76, 4.72], ["I", 5.2, 5.28], ["should", 5.4, 5.52], ["probably", 5.72, 5.92], ["write", 6.0, 6.24], ["something", 6.4, 6.56], ["about", 6.64, 6.8], ["that.", 6.88, 7.36]];
