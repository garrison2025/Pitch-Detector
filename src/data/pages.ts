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
        "Use the online pitch detector to measure pitch from one steady sound. The pitch meter shows its fundamental frequency in Hz, nearest musical note, and cents offset. Start the microphone, or try the clearly labeled synthetic demo before granting access. The tool estimates one periodic source, not a whole chord, song key or polyphonic transcription."
      ],
      [
        "Find a Musical Note by Sound",
        "If you are asking “what note is this?”, use the note finder to identify a sustained note played, sung or hummed. The note identifier compares the measured frequency against twelve-tone equal temperament with an adjustable A4 reference. Start in Quick detection for immediate note and frequency feedback, or switch to Studio analysis for the full trace, reference keyboard and input settings without restarting capture. The optional two-second microphone check replaces unsaved readings, releases the input and does not retain diagnostic samples as measurements. Use the reference keyboard to choose a target and hear the note, or use the detected note as the next reference target. The current measured frequency, nearest note reference and chosen target are separate values. Hear detected note plays the nearest reference pitch, not your recorded audio, and stops active measurement before playback. Export session frames. A note finder by voice works on one pitched sound at a time, not a melody transcription or a visual score reader."
      ],
      [
        "What Note Am I Singing?",
        "For singing or humming, begin with a comfortable sustained note. A voice note detector estimates fundamental frequency, not lyrics or vocal quality. A reading of A4 at 440 Hz is an example, not a result until you measure your own sound. Use the vocal pitch detector to check changes as you move between notes."
      ],
      [
        "Check Your Pitch Against a Target",
        "Use the voice pitch test to compare a single note against a chosen reference. A positive target error means sharp relative to the target and a negative error means flat. A 1,200-cent error is an octave. Display hold retains the displayed note for comparison, while the nearest measured note, frequency and detected-key highlight continue following the input. This pitch checker gives measurement feedback; it does not automatically tune, shift or repair the recording. As a microphone frequency detector it reports a periodic fundamental, not an arbitrary frequency spectrum, radio signal or noise frequency."
      ],
      [
        "Accuracy and Microphone Troubleshooting",
        "For pitch recognition online, allow microphone permission, use a steady tone and choose a quiet input. Stable mode uses a longer analysis window; fast mode favors responsiveness. Clarity measures periodicity rather than a probability of correctness. If input is weak or uncertain, no reliable note is shown. Review the methodology benchmark for synthetic noise performance and limitations."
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
        "Is a pitch detector the same as a frequency spectrum analyzer?",
        "No. This tool identifies the repeating fundamental of a pitched sound. A spectrum analyzer shows energy at many frequencies at once, and a DTMF tone detector decodes telephone keypad signals. These are different tasks."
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
        "Audio is processed in your browser. This version includes no advertising or audio upload service."
      ]
    ],
    "sectionIds": [
      "live-pitch",
      "note-by-sound",
      "singing-note",
      "target-pitch",
      "signal-quality"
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
        "Use the free vocal range test to find your comfortable singing range without forcing your voice. Start the microphone and sustain your lowest comfortable note; capture that endpoint once stable. Repeat at the high end, then confirm or adjust each endpoint independently. The guided range test listens for a fresh stable low note, stops capture for confirmation, then repeats for a comfortable high note. Retry either candidate without forcing your voice. Free singing range measurement collects stable observed extremes during one capture; finish and explicitly confirm both candidates. These are comfortable observed notes, not physiological limits. The endpoint evidence shows whether a note came from a stable microphone estimate or an unmeasured manual selection; adjusting one endpoint does not erase the other. The vocal range finder is a measurement aid, not a comprehensive singing assessment."
      ],
      [
        "Vocal Range Calculator",
        "If you already know your endpoints, select them manually. The voice range calculator subtracts the low MIDI note number from the high note number to report semitones and octaves. C3 to C5 equals 24 semitones, or two octaves. The endpoint frequency summary also shows the selected notes in Hz at the current A4 reference. These reference frequencies can differ from captured microphone estimates. A default example is not your measured range. Clear selected range to start again. Transfer selected bounds within C2–C6 to the practice tool using a local link; this transfers note numbers and tuning, not audio."
      ],
      [
        "Vocal Range Chart",
        "The chromatic voice range chart highlights the notes between your low and high selections. Listen to endpoint reference tones and compare their positions. The chart and printable result reflect the selected endpoints and identify their individual measurement evidence. They do not infer how comfortably every intervening note can be sung."
      ],
      [
        "Compare Common Voice Types",
        "A voice type test based on range alone cannot classify a singer reliably. Common vocal types include soprano, mezzo-soprano, contralto, tenor, baritone and bass. The soprano range, baritone vocal range and bass vocal range examples are approximate overlapping teaching references, not fixed biological limits. Tessitura, timbre, technique and comfort also matter. Do not use these ranges as a sex or health classifier."
      ],
      [
        "How to Find Your Singing Range",
        "To discover your vocal range, warm up gently, sustain a comfortable note, then repeat the measurement at each endpoint. Stop if singing feels uncomfortable. A vocal range test can vary with fatigue, technique and microphone conditions. Retest under similar conditions instead of pushing for the highest possible note."
      ]
    ],
    "faq": [
      [
        "How do I find my lowest and highest comfortable note?",
        "Sing each endpoint comfortably, sustain it, and confirm it after a stable reading."
      ],
      [
        "Can range determine voice type?",
        "No. It is one useful reference among several factors. Where the voice feels comfortable over a phrase (tessitura), timbre and register transitions matter. Use the reference ranges as context, not as a classification test."
      ],
      [
        "How are octaves calculated?",
        "Twelve semitones equal one octave. Count the interval between the two selected notes, not the number of note names including both endpoints. For example C3 to G4 is 19 semitones, about 1.58 octaves."
      ],
      [
        "Can I enter notes manually?",
        "Yes. Select both endpoints in the range calculator."
      ],
      [
        "Why do results vary?",
        "Warm-up, technique, fatigue, room noise and microphone quality may affect a measurement."
      ]
    ],
    "sectionIds": [
      "measure-range",
      "range-calculator",
      "range-chart",
      "voice-type-reference",
      "find-singing-range"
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
        "The music note frequency chart lists equal-tempered notes from C0 to B8. Each row identifies the note, octave, MIDI number and frequency in hertz. Use the note-name and octave filters together to find a single pitch or compare the same pitch class across octaves; print the table or download the selected rows as CSV. A note name without an octave is ambiguous: A3 is 220 Hz, A4 is 440 Hz and A5 is 880 Hz at the default reference. To find the frequency of E, F, G or B-flat, choose that pitch class, then the octave. For example E3 is 164.814 Hz, E4 is 329.628 Hz and E5 is 659.255 Hz."
      ],
      [
        "Note to Frequency Calculator",
        "Choose a note and octave to convert notes to Hz. Changing the A4 reference changes every frequency proportionally. With A4 = 440 Hz, C3 is about 130.813 Hz, C4 is 261.626 Hz and E4 is 329.628 Hz. A4 = 442 Hz is a different tuning reference, not a different note name."
      ],
      [
        "Frequency to Note Converter",
        "Enter a positive frequency to use the Hz to note converter. The tool returns the nearest MIDI note and its cents offset in twelve-tone equal temperament. At A4 = 440 Hz, 128 Hz is nearest C3 (about −37.6 cents). The result includes the nearest note's reference frequency as well as its cents offset. Copy a conversion link to reopen the selected note or frequency and A4 reference. Only numeric conversion parameters are included, not audio or session history. It is a mathematical conversion, not a microphone measurement."
      ],
      [
        "Piano Note Frequencies",
        "The piano note frequency chart uses equal temperament rather than measuring a real instrument. Select an octave on the interactive keyboard or use common note presets. The selected note includes its MIDI number, standard 88-key piano index where applicable, and period in milliseconds. Copy the conversion summary or send the nearest supported note to the detector as a target, without starting its microphone. Middle C (C4) is about 261.626 Hz at A4 = 440 Hz. C sharp and D flat share the same frequency in this tuning system, as do other enharmonic spellings. Actual instruments can use different tuning or stretch."
      ],
      [
        "Tuning and Equal Temperament",
        "For MIDI note number n, frequency = A4 × 2^((n−69)/12). To convert frequency to pitch, compute 69 + 12 log2(f/A4). A cent is one hundredth of a semitone; twelve semitones equal one octave. This pitch frequency chart assumes twelve-tone equal temperament, not every historical tuning system."
      ]
    ],
    "faq": [
      [
        "What frequency is middle C?",
        "Approximately 261.626 Hz at A4 = 440 Hz."
      ],
      [
        "What note is G3, and what is its frequency?",
        "G3 is G in the third scientific-pitch octave, seven semitones above C3. At A4 = 440 Hz its frequency is about 195.998 Hz. Select G in the pitch-class filter to compare other octaves."
      ],
      [
        "What frequency is B flat?",
        "It depends on octave and tuning. At A4 = 440 Hz, B-flat3 is about 233.082 Hz and B-flat4 is about 466.164 Hz. Choose A-sharp / B-flat in the table filter."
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
    ],
    "sectionIds": [
      "frequency-table",
      "note-to-frequency",
      "frequency-to-note",
      "piano-frequencies",
      "equal-temperament"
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
        "Use the voice Hz test to measure the fundamental frequency of a speaking voice. Read a short sentence naturally or sustain a comfortable sound. The voice frequency test shows values in hertz and the valid voiced time. For repeatable comparisons, use the 10, 15 or 30 second standardized reading test with the same passage, microphone position and room. Keep up to three eligible summaries in the current tab or export them as CSV. A result needs at least three seconds and 30% of scheduled time in valid voiced frames. It is not a test of vocal health, identity or loudness."
      ],
      [
        "Voice Frequency Distribution",
        "The voice frequency analyzer reports the median, lower and upper quartiles, and 10th and 90th percentiles of valid periodic frames. The P10–P90 band describes the central portion of valid measured pitch, not an absolute vocal limit. These describe the measured voice frequency range during the session, not the complete singing range of a person. Unvoiced consonants and uncertain frames do not contribute to the frequency distribution. The valid coverage and duration summary distinguish voiced from unvoiced or uncertain captured time; unsampled gaps are excluded, so this is not wall-clock coverage."
      ],
      [
        "How Deep Is My Voice?",
        "A deep voice test can be interpreted as a measurement of fundamental frequency: a lower measured frequency corresponds to lower pitch. There is no universal voice deepness score or objective attractiveness category. The lowest and highest stable estimates are based on consecutive valid frames of at least 0.3 seconds and do not establish physiological limits. Compare them with the median and quartiles, rather than judging your voice by a single frame."
      ],
      [
        "Understanding Fundamental Frequency",
        "When asking what frequency is human voice, distinguish the fundamental from its harmonics, formants and unvoiced sounds. Fundamental frequency changes with intonation and context. A voice octave range measured while speaking is different from a comfortable singing range. Compare voiced frequency in Hz under similar reading conditions, rather than treating a single low reading as a permanent voice-depth score. A digital input level in dBFS is not a calibrated sound pressure level."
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
    ],
    "sectionIds": [
      "measure-voice",
      "voice-distribution",
      "voice-depth",
      "fundamental-frequency"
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
        "The voice pitch analyzer tracks one periodic source over time. Use the live vocal pitch monitor to see pitch changes, missing frames and recorded measurements. The pitch tracker can display the musical-note scale or cents relative to the current target; it is not a chord detector or automatic pitch correction tool."
      ],
      [
        "Analyze an Audio File",
        "Use the audio file pitch detector to inspect a saved single-voice or single-instrument recording. Choose a local file, then review the measured pitch trace and stable note events rather than attempting to identify a whole song or mixed recording. The decoder automatically selects the highest-power channel or lets you explicitly reanalyze a different channel. This does not isolate a voice from a mix. Formats depend on browser decoding and displayed limits. The file stays local; no server upload is required. After successful decoding, supported native playback shows a selected-channel waveform and a shared browser-time cursor on the pitch trace. Switch the plot to Frequency (Hz) for a direct linear frequency view. Use 0.5×, 0.75× or 1× playback without altering measured data; browser pitch preservation and synchronization are approximate. Seek to a time or play and loop a selected interval; stable note events summarize consecutive estimated notes, not a transcription. Playback uses the original file, which may contain other channels. Synchronization is approximate and disabled if native and decoded durations differ substantially. Recording and download are explicit actions."
      ],
      [
        "Track Pitch Over Time",
        "Use the pitch monitor window controls or stop the session and select a precise time interval. Inspect median frequency, captured-frame coverage, voiced and uncertain captured duration, and recorded-target error. Stop (rather than pause) before editing or exporting a selected interval. Octave corrections are manual edits to the analysis, labeled as such; the original measured frequency is retained."
      ],
      [
        "Compare and Export Sessions",
        "Save a session explicitly to your browser, then select it to compare by session start, the first matching recorded target, or a manual time offset. The display-only median filter can reduce isolated jitter without changing exported measurements or scoring. The pitch recorder can export measurements as CSV and the plot as PNG, while JSON backup preserves the local archive. The comparison applies the current target; compare sessions recorded with similar settings."
      ]
    ],
    "faq": [
      [
        "How is a pitch monitor different from an instant detector?",
        "The monitor emphasizes a longer time series and session comparison. It tracks pitch measurements from one source, not identity, location, multi-speaker conversations or musical notation from a full mix."
      ],
      [
        "Can I analyze an audio file?",
        "Yes, within the displayed size and duration limits, for formats whose duration your browser can read and whose audio it can decode."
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
    ],
    "sectionIds": [
      "live-monitor",
      "audio-file",
      "pitch-track",
      "session-compare"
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
        "Choose a target note, hear the reference, stop playback and sing the note. Match the pitch within the selected tolerance and duration. The pitch matching test measures the frequency difference, including octave errors."
      ],
      [
        "Sing the Note",
        "Use a comfortable target and repeat a sustained note. Correctly singing the note name in a different octave is not a correct target match. Reference playback and microphone measurement are separated."
      ],
      [
        "Practice Pitch Accuracy",
        "Practice one note or a generated major scale. Beginner listen-and-match mode plays the target with the microphone off, then waits for explicit capture and a 0.6-second continuous in-tolerance match. A successful attempt prepares the next comfortable chromatic target without playing or starting capture automatically. Run a full scale with eight automatically advancing visual targets, then inspect each note's accuracy, coverage, overall hit rate and median pitch error. No reference tone plays during scored capture; listen before starting and stop if a target is uncomfortable. Prepare the lowest overall-hit note for a separate retry or export the results locally. The singing test measures pitch matching only, not rhythm, tone quality, interpretation or overall singing ability. The tool does not encourage a highest-note challenge."
      ],
      [
        "Train Within Your Vocal Range",
        "Select a comfortable low and high note before generating a sequence. For interval listening, hear two reference tones and enter their distance in semitones without needing a microphone."
      ],
      [
        "Understand Your Results",
        "Accuracy uses matching voiced time divided by valid voiced time. Coverage uses valid voiced time divided by the scheduled exercise duration. Overall hit rate uses matching voiced time divided by the full exercise duration. Low coverage can make a high accuracy percentage misleading. Practice scoring uses captured frame durations clipped to the scheduled exercise window; missing samples are not credited. The completed score identifies the original note, duration, tolerance and tuning, even when you choose the next target."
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
    ],
    "sectionIds": [
      "match-target",
      "sing-note",
      "practice-accuracy",
      "comfortable-range",
      "practice-results"
    ]
  }
];
export const support = [
  {
    "slug": "about",
    "h1": "About Vocal Pitch Tools",
    "desc": "An independent browser-local toolset for single-note pitch and vocal analysis.",
    "body": "Vocal Pitch Tools is a collection of free musical measurement and practice tools. No account or paid API is required."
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
    "desc": "How Vocal Pitch Tools handles microphone audio and local data.",
    "body": "Microphone access is requested only after a user action. Audio and files are analyzed on your device; this ad-free version contains no advertising, analytics or audio upload endpoint. Explicitly saved session measurements remain in browser storage until deleted. Optional audio recordings remain in memory unless you download them. Use Discard recording or Reset to clear the in-page recording; downloaded files are not removed. Hosting providers may process ordinary request logs. Clearing browser data removes local session data. If you choose to contact us by email, your message and email address may be processed to respond to your request. Do not send private audio or sensitive information."
  },
  {
    "slug": "terms",
    "h1": "Terms of use",
    "desc": "Limitations and responsible use of the measurement tools.",
    "body": "Use the tools for educational and musical purposes. They are not medical instruments, calibrated sound-level meters or comprehensive singing assessments. Do not force your voice. Results depend on the input and device. The tools are provided without a guarantee of accuracy or availability."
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
    "desc": "Contact Vocal Pitch Tools or report reproducible technical issues.",
    "body": "Report a technical issue through the repository issue tracker. Include the browser, device, steps and expected result. Do not include private recordings or sensitive information. For support or privacy questions, use the contact email below."
  }
];
