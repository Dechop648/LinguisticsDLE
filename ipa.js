
// ========================================
// LINGUISTICSDLE
// IPA Reference Database
// ========================================

const ipaDatabase = {

    consonants: [

        {
            symbol: "p",
            example: "pin",
            classification: "Voiceless bilabial stop",
            description: "Bring both lips together and release the air without vibrating your vocal folds."
        },

        {
            symbol: "b",
            example: "bin",
            classification: "Voiced bilabial stop",
            description: "Similar to [p], but produced with vocal fold vibration."
        },

        {
            symbol: "t",
            example: "top",
            classification: "Voiceless alveolar stop",
            description: "Place your tongue against the ridge behind your upper teeth and release the air."
        },

        {
            symbol: "d",
            example: "dog",
            classification: "Voiced alveolar stop",
            description: "Similar to [t], but produced with vocal fold vibration."
        },

        {
            symbol: "k",
            example: "cat",
            classification: "Voiceless velar stop",
            description: "Raise the back of your tongue against the soft palate and release the air."
        },

        {
            symbol: "ɡ",
            example: "go",
            classification: "Voiced velar stop",
            description: "Similar to [k], but produced with vocal fold vibration."
        },

        {
            symbol: "f",
            example: "fish",
            classification: "Voiceless labiodental fricative",
            description: "Allow air to pass between your upper teeth and lower lip."
        },

        {
            symbol: "v",
            example: "van",
            classification: "Voiced labiodental fricative",
            description: "Similar to [f], but produced with vocal fold vibration."
        },

        {
            symbol: "θ",
            example: "think",
            classification: "Voiceless dental fricative",
            description: "Allow air to pass between your tongue and teeth without vocal fold vibration."
        },

        {
            symbol: "ð",
            example: "this",
            classification: "Voiced dental fricative",
            description: "Similar to [θ], but produced with vocal fold vibration."
        },

        {
            symbol: "s",
            example: "sun",
            classification: "Voiceless alveolar fricative",
            description: "Direct air through a narrow space near the ridge behind your upper teeth."
        },

        {
            symbol: "z",
            example: "zoo",
            classification: "Voiced alveolar fricative",
            description: "Similar to [s], but produced with vocal fold vibration."
        },

        {
            symbol: "ʃ",
            example: "ship",
            classification: "Voiceless postalveolar fricative",
            description: "The sound commonly represented by sh in English."
        },

        {
            symbol: "ʒ",
            example: "measure",
            classification: "Voiced postalveolar fricative",
            description: "The voiced counterpart of [ʃ]. It occurs in the middle of measure."
        },

        {
            symbol: "h",
            example: "house",
            classification: "Voiceless glottal fricative",
            description: "Air passes through the open glottis, producing the English h sound."
        },

        {
            symbol: "tʃ",
            example: "chair",
            classification: "Voiceless postalveolar affricate",
            description: "A stop followed by frication, commonly spelled ch in English."
        },

        {
            symbol: "dʒ",
            example: "judge",
            classification: "Voiced postalveolar affricate",
            description: "The voiced counterpart of [tʃ], commonly represented by j."
        },

        {
            symbol: "m",
            example: "man",
            classification: "Voiced bilabial nasal",
            description: "Close both lips while allowing air to escape through your nose."
        },

        {
            symbol: "n",
            example: "no",
            classification: "Voiced alveolar nasal",
            description: "Place your tongue behind your upper teeth while air escapes through your nose."
        },

        {
            symbol: "ŋ",
            example: "sing",
            classification: "Voiced velar nasal",
            description: "Raise the back of your tongue while allowing air to escape through your nose."
        },

        {
            symbol: "l",
            example: "light",
            classification: "Voiced alveolar lateral approximant",
            description: "Place your tongue near the alveolar ridge while allowing air around its sides."
        },

        {
            symbol: "ɹ",
            example: "red",
            classification: "Voiced alveolar approximant",
            description: "A common IPA representation of the American English r sound."
        },

        {
            symbol: "j",
            example: "yes",
            classification: "Voiced palatal approximant",
            description: "Represents the English y sound, rather than the sound in judge."
        },

        {
            symbol: "w",
            example: "water",
            classification: "Voiced labial-velar approximant",
            description: "Round your lips while raising the back of your tongue."
        },

        {
            symbol: "ɾ",
            example: "butter",
            classification: "Voiced alveolar tap",
            description: "Briefly tap your tongue against the alveolar ridge. This often replaces t or d between vowels in American English."
        },

        {
            symbol: "ʔ",
            example: "uh-oh",
            classification: "Glottal stop",
            description: "Briefly close the vocal folds to interrupt airflow."
        }

    ],


    vowels: [

        {
            symbol: "i",
            example: "fleece",
            classification: "High front unrounded vowel",
            description: "Raise your tongue toward the front of your mouth without rounding your lips."
        },

        {
            symbol: "ɪ",
            example: "kit",
            classification: "Near-high near-front unrounded vowel",
            description: "A slightly lower and more centralized vowel than [i]."
        },

        {
            symbol: "e",
            example: "face (some pronunciations)",
            classification: "Close-mid front unrounded vowel",
            description: "A front vowel that can occur as part of the English FACE diphthong."
        },

        {
            symbol: "ɛ",
            example: "dress",
            classification: "Open-mid front unrounded vowel",
            description: "A front vowel produced with the tongue lower than for [e]."
        },

        {
            symbol: "æ",
            example: "trap",
            classification: "Near-low front unrounded vowel",
            description: "A low front vowel whose pronunciation varies considerably across American dialects."
        },

        {
            symbol: "a",
            example: "time (some Southern pronunciations)",
            classification: "Low front unrounded vowel",
            description: "An open vowel that may occur when the Southern English /aɪ/ diphthong becomes a monophthong."
        },

        {
            symbol: "ɑ",
            example: "lot",
            classification: "Low back unrounded vowel",
            description: "An open back vowel found in words such as cot in many American dialects."
        },

        {
            symbol: "ɔ",
            example: "thought",
            classification: "Open-mid back rounded vowel",
            description: "A rounded back vowel that some speakers distinguish from [ɑ]."
        },

        {
            symbol: "o",
            example: "goat (some pronunciations)",
            classification: "Close-mid back rounded vowel",
            description: "A rounded back vowel that can occur as part of the English GOAT diphthong."
        },

        {
            symbol: "ʊ",
            example: "foot",
            classification: "Near-high near-back rounded vowel",
            description: "A slightly lower and more centralized vowel than [u]."
        },

        {
            symbol: "u",
            example: "goose",
            classification: "High back rounded vowel",
            description: "A traditionally back vowel that is often produced farther forward in modern English dialects."
        },

        {
            symbol: "ʉ",
            example: "goose (some pronunciations)",
            classification: "High central rounded vowel",
            description: "A rounded vowel produced with the tongue closer to the center of the mouth."
        },

        {
            symbol: "ʌ",
            example: "strut",
            classification: "Open-mid back unrounded vowel",
            description: "A conventional symbol for the STRUT vowel, which is often more central in American English."
        },

        {
            symbol: "ə",
            example: "about",
            classification: "Mid central vowel (schwa)",
            description: "A common vowel found in unstressed syllables."
        },

        {
            symbol: "ɝ",
            example: "bird",
            classification: "Stressed r-colored vowel",
            description: "A vowel with r-coloring, common in stressed syllables of rhotic American English."
        },

        {
            symbol: "ɚ",
            example: "teacher",
            classification: "Unstressed r-colored vowel",
            description: "An r-colored schwa commonly found in unstressed syllables."
        }

    ],


    diphthongs: [

        {
            symbol: "aɪ",
            example: "price",
            classification: "Diphthong",
            description: "Begins with an open vowel and moves toward a high front vowel."
        },

        {
            symbol: "aʊ",
            example: "mouth",
            classification: "Diphthong",
            description: "Begins with an open vowel and moves toward a high back vowel."
        },

        {
            symbol: "ɔɪ",
            example: "choice",
            classification: "Diphthong",
            description: "Begins with a rounded back vowel and moves toward a high front vowel."
        },

        {
            symbol: "eɪ",
            example: "face",
            classification: "Diphthong",
            description: "Moves from a mid front vowel toward a high front vowel."
        },

        {
            symbol: "oʊ",
            example: "goat",
            classification: "Diphthong",
            description: "Moves from a mid back vowel toward a high back vowel."
        },

        {
            symbol: "ɛə",
            example: "cat (some Inland North pronunciations)",
            classification: "Vowel glide",
            description: "A movement from a raised front vowel toward a central vowel. It can illustrate certain raised pronunciations of the TRAP vowel."
        },

        {
            symbol: "oə",
            example: "thought (some New York pronunciations)",
            classification: "Vowel glide",
            description: "A movement from a rounded vowel toward a central vowel."
        }

    ],


    other: [

        {
            symbol: "ˈ",
            example: "[ˈbʌtɚ]",
            classification: "Primary stress",
            description: "Indicates that the following syllable receives the strongest stress."
        },

        {
            symbol: "ˌ",
            example: "[ˌʌndɚˈstænd]",
            classification: "Secondary stress",
            description: "Indicates that the following syllable receives secondary stress."
        },

        {
            symbol: "ː",
            example: "[taːm]",
            classification: "Length mark",
            description: "Indicates that the preceding sound is lengthened."
        },

        {
            symbol: ".",
            example: "[ə.baʊt]",
            classification: "Syllable boundary",
            description: "Separates syllables within a phonetic transcription."
        },

        {
            symbol: "◌̃",
            example: "[æ̃]",
            classification: "Nasalization",
            description: "Indicates that a sound is produced with airflow through the nose."
        },

        {
            symbol: "ʰ",
            example: "[pʰɪn]",
            classification: "Aspiration",
            description: "Indicates a noticeable release of air following a consonant."
        }

    ]

};
