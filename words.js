
// ========================================
// LINGUISTICSDLE
// Word and Dialect Database
// ========================================

const wordBank = [

    // Puzzle 1 — Southern United States

    {
        word: "TIME",
        ipa: "[tɑːm]",

        region: "Southern United States",
        dialect: "Southern American English",

        latitude: 33.8,
        longitude: -85.5,
        radius: 650000,

        feature: "/aɪ/ Monophthongization",

        description:
            "In some Southern dialects, the diphthong /aɪ/ " +
            "can become a single vowel sound. Words like " +
            "time and ride may be pronounced without the " +
            "usual glide between vowel sounds. This is " +
            "one characteristic of the Southern Vowel Shift.",

        source:
            "Jacewicz, Fox, and Salmons (2011). Vowel change " +
            "across three age groups of speakers in three " +
            "regional varieties of American English. " +
            "Journal of Phonetics, 39(4), 683–693. See p. 684.",

        sourceUrl:
            "https://pmc.ncbi.nlm.nih.gov/articles/PMC3224016/"
    },


    // Puzzle 2 — Eastern New England

    {
        word: "PARK",
        ipa: "[paːk]",

        region: "Eastern New England",
        dialect: "Traditional Eastern New England English",

        latitude: 42.4,
        longitude: -71.1,
        radius: 220000,

        feature: "Non-rhoticity",

        description:
            "Some speakers in Eastern New England do not " +
            "pronounce the /r/ sound after a vowel when " +
            "it is followed by a consonant or a pause. " +
            "This is known as non-rhoticity and is traditionally " +
            "associated with Boston speech. Research also " +
            "shows that this feature is becoming less common " +
            "among younger speakers in parts of New England.",

        source:
            "Stanford, Severance, and Baclawski (2014). " +
            "Multiple vectors of unidirectional dialect " +
            "change in eastern New England. " +
            "Language Variation and Change, 26(1), 103–140.",

        sourceUrl:
            "https://www.cambridge.org/core/journals/language-variation-and-change/article/abs/multiple-vectors-of-unidirectional-dialect-change-in-eastern-new-england/FAA3DF289DF432541334E7CA44FB2116"
    },


    // Puzzle 3 — Inland North

    {
        word: "CAT",
        ipa: "[kɛət]",

        region: "Inland North — Great Lakes Region",
        dialect: "Inland Northern American English",

        latitude: 43.0,
        longitude: -84.5,
        radius: 550000,

        feature: "Northern Cities Shift",

        description:
            "The Northern Cities Shift involves changes " +
            "to several vowel sounds. One traditional " +
            "characteristic is the raising and fronting " +
            "of /æ/, the vowel in cat. This vowel can also " +
            "develop a noticeable glide, represented here " +
            "as [ɛə]. The shift has historically been " +
            "associated with cities around the Great Lakes.",

        source:
            "Jacewicz, Fox, and Salmons (2011). Vowel change " +
            "across three age groups of speakers in three " +
            "regional varieties of American English. " +
            "Journal of Phonetics, 39(4), 683–693. See p. 684.",

        sourceUrl:
            "https://pmc.ncbi.nlm.nih.gov/articles/PMC3224016/"
    },


    // Puzzle 4 — Western United States

    {
        word: "CAUGHT",
        ipa: "[kɑt]",
        alternatives: ["COT"],

        region: "Western United States and other regions",
        dialect: "Western American English",

        latitude: 40.5,
        longitude: -116.0,
        radius: 850000,

        feature: "Cot-Caught Merger",

        description:
            "The cot-caught merger occurs when the vowels " +
            "/ɑ/ and /ɔ/ are no longer distinguished. " +
            "Speakers with this merger may pronounce cot " +
            "and caught identically. This feature is found " +
            "in the Western United States, but research " +
            "also documents it in New England and the Midland. " +
            "The highlighted region is only one example.",

        source:
            "Clopper, Pisoni, and de Jong (2005). Acoustic " +
            "characteristics of the vowel systems of six " +
            "regional varieties of American English. " +
            "Journal of the Acoustical Society of America, " +
            "118(3), 1661–1676.",

        sourceUrl:
            "https://pmc.ncbi.nlm.nih.gov/articles/PMC3432912/"
    },


    // Puzzle 5 — Southern United States

    {
        word: "GOOSE",
        ipa: "[ɡʉs]",

        region: "Southern United States and other regions",
        dialect: "Southern American English",

        latitude: 34.0,
        longitude: -85.0,
        radius: 650000,

        feature: "/u/ Fronting",

        description:
            "The vowel /u/, as in goose, is traditionally " +
            "classified as a high back vowel. Some speakers " +
            "produce this vowel closer to the center or " +
            "front of the mouth. Research documents back " +
            "vowel fronting among Southern American English " +
            "speakers. This feature also occurs in other " +
            "varieties of English.",

        source:
            "Clopper, Pisoni, and de Jong (2005). Acoustic " +
            "characteristics of the vowel systems of six " +
            "regional varieties of American English. " +
            "Journal of the Acoustical Society of America, " +
            "118(3), 1661–1676.",

        sourceUrl:
            "https://pmc.ncbi.nlm.nih.gov/articles/PMC3432912/"
    },


    // Puzzle 6 — New York City

    {
        word: "THOUGHT",
        ipa: "[θoət]",

        region: "New York City Area",
        dialect: "Traditional New York City English",

        latitude: 40.7,
        longitude: -74.0,
        radius: 250000,

        feature: "THOUGHT Vowel Raising",

        description:
            "Traditional New York City English is known " +
            "for a raised pronunciation of the THOUGHT " +
            "vowel, sometimes accompanied by a glide. " +
            "Research by Kara Becker found that this " +
            "pronunciation is becoming less common among " +
            "younger speakers in the Lower East Side. " +
            "This demonstrates how dialects change over time.",

        source:
            "Becker (2014). The social motivations of " +
            "reversal: Raised BOUGHT in New York City English. " +
            "Language in Society, 43(4), 395–420.",

        sourceUrl:
            "https://www.reed.edu/linguistics/becker/Becker_2014_BOUGHT.pdf"
    }

];
