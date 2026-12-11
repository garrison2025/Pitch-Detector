export const pages = [
  {
    "slug": "",
    "kind": "detector",
    "nav": "Pitch Detector",
    "title": "Free Online Pitch Detector – Find Notes & Vocal Pitch",
    "h1": "Online Pitch Detector",
    "desc": "Detect musical notes, frequency and pitch accuracy in real time with your microphone. Analyze singing, humming or one instrument note locally.",
    "tag": "01 / LIVE MEASUREMENT",
    "sections": [
      [
        "Real-Time Pitch Detector",
        "Start your microphone and sing or hum one sustained note. The current fundamental frequency, nearest musical note and cents offset update as the signal changes."
      ],
      [
        "Find a Musical Note by Sound",
        "The note finder compares the measured frequency with equal-tempered notes using your chosen A4 reference. It is intended for a single pitched source, not chords or song transcription."
      ],
      [
        "What Note Am I Singing?",
        "Sing a comfortable note, or try a short hum. Compare your result with the reference keyboard. A jump of an octave can happen when harmonics are stronger than the fundamental."
      ],
      [
        "Check Your Pitch Against a Target",
        "Choose a reference note and adjust the tolerance. A target error of 1,200 cents is an octave, even when the note name is the same. This tool provides feedback; it does not modify or auto-tune your voice."
      ],
      [
        "Accuracy and Microphone Troubleshooting",
        "Use a quiet room, a steady sound and a comfortable distance from your microphone. If the pitch finder struggles with a low note, switch to Stable mode, which uses a longer analysis window. Low signal or uncertain periodicity is shown as unavailable rather than as a guessed note. Browser permissions and device settings affect results. The methodology page reports synthetic noise tests and their limitations."
      ]
    ],
    "faq": [
      [
        "Can I identify a note by humming?",
        "Yes, use a steady single-note hum. Results depend on signal quality."
      ],
      [
        "Does it recognize chords?",
        "No. It estimates one fundamental frequency at a time."
      ],
      [
        "Why does the octave jump?",
        "Harmonics may dominate the fundamental. Check the candidate frequencies and use a steady tone."
      ],
      [
        "Why is the microphone not working?",
        "Use HTTPS or localhost, allow microphone access in your browser and check the selected input."
      ],
      [
        "Is audio uploaded?",
        "This preview processes audio in your browser and includes no advertising or upload service."
      ]
    ]
  },
  {
    "slug": "vocal-range-test",
    "kind": "range",
    "nav": "Vocal Range",
    "title": "Vocal Range Test – Find Your Singing Range",
    "h1": "Vocal Range Test",
    "desc": "Find your comfortable low and high singing notes, calculate your range and compare it with common voice-type references.",
    "tag": "02 / RANGE MAPPING",
    "sections": [
      [
        "Test Your Vocal Range Online",
        "Measure your comfortable low and high notes separately. Sustain each note without forcing your voice and confirm the detected endpoint. You can repeat either endpoint."
      ],
      [
        "Vocal Range Calculator",
        "Enter two notes manually to calculate the distance in semitones and octaves. The distance is based on note numbers, not a judgment of singing skill."
      ],
      [
        "Vocal Range Chart",
        "The chromatic range keyboard highlights the span between your selected low and high notes. Reference tones can help you identify endpoints. For example, C3 to C5 covers 24 semitones, or two octaves. A default example is not a measured result."
      ],
      [
        "Compare Common Voice Types",
        "Typical ranges overlap substantially. Comfortable range, tessitura, timbre and training all matter; a range test alone cannot determine your voice type."
      ],
      [
        "How to Find Your Singing Range",
        "Warm up gently, stay within your comfortable voice and stop if singing feels uncomfortable. Repeat measurements under similar conditions."
      ]
    ],
    "faq": [
      [
        "How do I find my lowest and highest comfortable note?",
        "Sing each endpoint comfortably, sustain it, and confirm it after a stable reading."
      ],
      [
        "Can range determine voice type?",
        "No. It is one useful reference among several factors."
      ],
      [
        "How are octaves calculated?",
        "Twelve semitones equal one octave."
      ],
      [
        "Can I enter notes manually?",
        "Yes. Select both endpoints in the range calculator."
      ],
      [
        "Why do results vary?",
        "Warm-up, technique, fatigue, room noise and microphone quality may affect a measurement."
      ]
    ]
  },
  {
    "slug": "note-frequency-chart",
    "kind": "chart",
    "nav": "Note Frequencies",
    "title": "Music Note Frequency Chart & Hz to Note Converter",
    "h1": "Music Note Frequency Chart",
    "desc": "Browse musical note frequencies, convert notes to Hz and Hz to notes, and adjust reference tuning.",
    "tag": "03 / MUSICAL REFERENCE",
    "sections": [
      [
        "Music Note Frequency Table",
        "The table lists equal-tempered note frequencies across octaves, with A4 set to 440 Hz by default."
      ],
      [
        "Note to Frequency Calculator",
        "Choose a note and octave to calculate its frequency. Changing A4 scales every frequency proportionally."
      ],
      [
        "Frequency to Note Converter",
        "Enter a positive frequency to find its nearest note and the offset in cents."
      ],
      [
        "Piano Note Frequencies",
        "Middle C is approximately 261.626 Hz at A4 = 440 Hz. Enharmonic spellings represent the same frequency in twelve-tone equal temperament."
      ],
      [
        "Tuning and Equal Temperament",
        "For MIDI note number n, frequency = A4 × 2^((n−69)/12). A cent is one hundredth of a semitone. The reference table can be downloaded or printed."
      ]
    ],
    "faq": [
      [
        "What frequency is middle C?",
        "Approximately 261.626 Hz at A4 = 440 Hz."
      ],
      [
        "How do you convert Hz to a note?",
        "Calculate 69 + 12 log2(f / A4), then round to the nearest MIDI note."
      ],
      [
        "Why does A4 tuning vary?",
        "Musicians may use different reference tuning standards."
      ],
      [
        "What are cents?",
        "A logarithmic interval unit; 100 cents equals a semitone."
      ],
      [
        "Are enharmonic notes equal in frequency?",
        "Yes in twelve-tone equal temperament."
      ]
    ]
  },
  {
    "slug": "voice-hz-test",
    "kind": "voice",
    "nav": "Voice Hz",
    "title": "Voice Hz Test – Measure Your Voice Frequency",
    "h1": "Voice Hz Test",
    "desc": "Measure the fundamental frequency and pitch variation of your speaking voice using local microphone analysis.",
    "tag": "04 / VOICE FREQUENCY",
    "sections": [
      [
        "Measure Your Voice Frequency",
        "Read a short sentence naturally or sustain a comfortable sound. The tool measures the periodic fundamental frequency in hertz."
      ],
      [
        "Voice Frequency Distribution",
        "Review the median, lower and upper quartiles and valid voiced duration. Unvoiced consonants and uncertain frames do not contribute to the frequency statistic."
      ],
      [
        "How Deep Is My Voice?",
        "A lower measured fundamental means a lower pitch, not a reliable judgment of identity, attractiveness or vocal health."
      ],
      [
        "Understanding Fundamental Frequency",
        "A voice contains harmonics and unvoiced sounds. The fundamental frequency is different from loudness, formants and timbre."
      ]
    ],
    "faq": [
      [
        "What does Hz measure?",
        "Cycles per second."
      ],
      [
        "Can frequency determine voice type?",
        "Not by itself."
      ],
      [
        "Why does speech pitch change?",
        "Intonation, emphasis and vocal production vary throughout speech."
      ],
      [
        "How can I reduce background noise?",
        "Use a quieter room and calibrate the noise gate while silent."
      ],
      [
        "Does the test measure loudness?",
        "The input meter reports digital signal level in dBFS, not calibrated sound pressure."
      ]
    ]
  },
  {
    "slug": "voice-pitch-analyzer",
    "kind": "analyzer",
    "nav": "Pitch Analyzer",
    "title": "Voice Pitch Analyzer – Live Vocal Pitch Monitor",
    "h1": "Voice Pitch Analyzer",
    "desc": "Monitor vocal pitch over time, inspect valid notes and compare locally saved audio-analysis sessions.",
    "tag": "05 / SESSION ANALYSIS",
    "sections": [
      [
        "Live Vocal Pitch Monitor",
        "Capture a single pitched source and view its time-series. Gaps represent missing or uncertain measurements."
      ],
      [
        "Analyze an Audio File",
        "Select a local single-voice or single-instrument recording. File decoding depends on your browser. No upload is performed."
      ],
      [
        "Track Pitch Over Time",
        "Switch between a musical-note scale and target error, select the display window, and inspect recorded frames. After stopping the vocal pitch monitor, choose an exact time interval to calculate its median frequency, captured-frame coverage and median target error. Manual octave corrections are labeled and preserve original frequencies."
      ],
      [
        "Compare and Export Sessions",
        "Save a session explicitly, compare it with another local session and export measured frames. Stored sessions are limited to the device."
      ]
    ],
    "faq": [
      [
        "How is a pitch monitor different from an instant detector?",
        "The monitor emphasizes a longer time series and session comparison."
      ],
      [
        "Can I analyze an audio file?",
        "Yes, within the displayed size and duration limits, for formats your browser decodes."
      ],
      [
        "How are gaps handled?",
        "Uncertain frames remain gaps."
      ],
      [
        "How can I compare sessions?",
        "Save a session, then select it as a comparison."
      ],
      [
        "Can I export the analysis?",
        "CSV and plot PNG export are available for captured data."
      ]
    ]
  },
  {
    "slug": "pitch-matching-test",
    "kind": "practice",
    "nav": "Pitch Practice",
    "title": "Pitch Matching Test – Hear a Note and Sing It Back",
    "h1": "Pitch Matching Test",
    "desc": "Practice matching reference notes, see your pitch error and track your accuracy with guided local singing exercises.",
    "tag": "06 / PRACTICE LAB",
    "sections": [
      [
        "Match the Pitch",
        "Choose a comfortable target note, hear the reference tone, stop playback, and sing the note."
      ],
      [
        "Sing the Note",
        "Set your tolerance and duration. An octave error is not counted as a correct match."
      ],
      [
        "Practice Pitch Accuracy",
        "Repeat single notes or try an original scale sequence. This measures pitch matching, not overall singing ability."
      ],
      [
        "Train Within Your Vocal Range",
        "Choose a comfortable range and use simple generated exercises. Listen to interval pairs and identify their semitone distance."
      ],
      [
        "Understand Your Results",
        "Accuracy is matched voiced time divided by valid voiced time. Coverage is valid time divided by the exercise duration. Overall hit rate uses the full exercise window."
      ]
    ],
    "faq": [
      [
        "Do I need a microphone?",
        "Singing feedback requires a microphone; listening exercises do not."
      ],
      [
        "Can I choose my comfortable range?",
        "Yes, choose target notes and a range before practice."
      ],
      [
        "Does an octave error count?",
        "No, it is outside the supported tolerance."
      ],
      [
        "What is the difference between accuracy and coverage?",
        "Accuracy uses valid voiced time; coverage uses all scheduled exercise time."
      ],
      [
        "Is this a complete singing assessment?",
        "No. It does not assess tone, rhythm, technique or expression."
      ]
    ]
  }
];
export const support = [
  {
    "slug": "about",
    "h1": "About Voice Observatory",
    "desc": "An independent browser-local toolset for single-note pitch and vocal analysis.",
    "body": "Voice Observatory is a collection of free musical measurement and practice tools. The project is in a pre-release verification state. No account or paid API is required."
  },
  {
    "slug": "methodology",
    "h1": "Measurement methodology",
    "desc": "Understand how pitch, frequency, cents and practice results are calculated.",
    "body": "The detector uses a normalized square difference function (NSDF) with FFT-based autocorrelation to identify candidate periods. Clarity is a signal-periodicity measure, not a probability of correctness. Cents = 1200 log2(measured / reference). Synthetic signal tests do not establish accuracy on every real device or voice. Score calculations keep missing voiced time distinct from matching voiced time."
  },
  {
    "slug": "privacy",
    "h1": "Privacy",
    "desc": "How this preview handles microphone audio and local data.",
    "body": "Microphone access is requested only after a user action. Audio and files are analyzed on your device; this preview contains no advertising, analytics or audio upload endpoint. Explicitly saved session measurements remain in browser storage until deleted. Optional audio recordings remain in memory unless you download them. Hosting providers may process ordinary request logs. Clearing browser data removes local session data."
  },
  {
    "slug": "terms",
    "h1": "Terms of use",
    "desc": "Limitations and responsible use of the measurement tools.",
    "body": "Use the tools for educational and musical purposes. They are not medical instruments, calibrated sound-level meters or comprehensive singing assessments. Do not force your voice. Results depend on the input and device. The preview is provided without a guarantee of accuracy or availability."
  },
  {
    "slug": "help",
    "h1": "Microphone and audio help",
    "desc": "Troubleshoot microphone access, signal quality and file decoding.",
    "body": "Open the site using HTTPS or localhost. Allow microphone access when prompted; if denied, use the browser site settings to restore permission. Select the desired input after authorization. Try a quiet room, stop reference playback and check that the operating system is receiving audio. If a local file cannot be decoded, try a short mono WAV file. The tool is intended for single pitched sounds."
  },
  {
    "slug": "contact",
    "h1": "Contact and feedback",
    "desc": "Report reproducible issues with the preview.",
    "body": "Report a technical issue through the repository issue tracker. Include the browser, device, steps and expected result. Do not include private recordings or sensitive information. A dedicated support email has not yet been configured."
  }
];
