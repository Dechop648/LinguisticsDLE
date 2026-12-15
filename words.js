
// ========================================
// LINGUISTICSDLE
// Word and Dialect Database
// ========================================

const wordBank = [

    // Puzzle 1 — Southern United States

    {
        word: "TIME",
        ipa: "[taːm]",

        region: "Southern United States",
        dialect: "Southern American English",

        latitude: 33.8,
        longitude: -85.5,
        radius: 650000,

        feature: "/aɪ/ Monophthongization",

        description:
            "In some Southern dialects, the diphthong /aɪ/ " +
            "can become a single vowel sound. This means " +
            "that words like time and ride may be pronounced " +
            "without the usual glide between vowel sounds.",

        source:
            "Jacewicz et al. (2011). Vowel change across " +
            "three age groups of speakers in three regional " +
            "varieties of American English.",

        sourceUrl:
            "https://pmc.ncbi.nlm.nih.gov/articles/PMC3224016/"
    },


    // Puzzle 2 — Eastern New England

    {
        word: "PARK",
        ipa: "[pɑːk]",

        region: "Eastern New England",
        dialect: "Traditional Eastern New England English",

        latitude: 42.4,
        longitude: -71.1,
        radius: 220000,

        feature: "Non-rhoticity",

        description:
            "Some speakers in Eastern New England do not " +
            "pronounce the /r/ sound after a vowel when " +
            "another vowel does not follow it. This is " +
            "known as non-rhoticity. It is traditionally " +
            "associated with Boston speech, although not " +
            "everyone in Boston speaks this way.",

        source:
            "Clopper and Pisoni (2004). Some acoustic cues " +
            "for the perceptual categorization of American " +
            "English regional dialects.",

        sourceUrl:
            "https://pmc.ncbi.nlm.nih.gov/articles/PMC3065110/"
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
            "to several vowel sounds. One characteristic " +
            "is the raising of /æ/, the vowel in cat. " +
            "For some speakers, this vowel can also develop " +
            "a noticeable glide. The shift has historically " +
            "been associated with cities around the Great Lakes.",

        source:
            "Jacewicz et al. (2011). Vowel change across " +
            "three age groups of speakers in three regional " +
            "varieties of American English.",

        sourceUrl:
            "https://pmc.ncbi.nlm.nih.gov/articles/PMC3224016/"
    },


    // Puzzle 4 — Western United States

    {
        word: "CAUGHT",
        ipa: "[kɑt]",
        alternatives: ["COT"],

        region: "Western United States",
        dialect: "Western American English",

        latitude: 40.5,
        longitude: -116.0,
        radius: 850000,

        feature: "Cot-Caught Merger",

        description:
            "The cot-caught merger occurs when the vowels " +
            "/ɑ/ and /ɔ/ are no longer distinguished. " +
            "Speakers with this merger may pronounce cot " +
            "and caught identically. This feature is common " +
            "in the Western United States but is also found " +
            "in other regions.",

        source:
            "Clopper and Pisoni (2004). Some acoustic cues " +
            "for the perceptual categorization of American " +
            "English regional dialects.",

        sourceUrl:
            "https://pmc.ncbi.nlm.nih.gov/articles/PMC3065110/"
    },


    // Puzzle 5 — Western United States

    {
        word: "GOOSE",
        ipa: "[gʉs]",

        region: "Western United States",
        dialect: "Western American English",

        latitude: 37.0,
        longitude: -119.5,
        radius: 700000,

        feature: "/u/ Fronting",

        description:
            "The vowel /u/, as in goose, is traditionally " +
            "classified as a high back vowel. Some American " +
            "English speakers produce this vowel closer " +
            "to the center or front of the mouth. This " +
            "feature occurs in Western English and several " +
            "other American dialects.",

        source:
            "Clopper and Pisoni (2006). The Nationwide " +
            "Speech Project: A new corpus of American " +
            "English dialects.",

        sourceUrl:
            "https://doi.org/10.1016/j.specom.2005.09.010"
    },


    // Puzzle 6 — Mid-Atlantic

    {
        word: "THOUGHT",
        ipa: "[θoət]",

        region: "Mid-Atlantic — New York City Area",
        dialect: "Traditional Mid-Atlantic English",

        latitude: 40.7,
        longitude: -74.0,
        radius: 250000,

        feature: "THOUGHT Vowel Raising",

        description:
            "Some traditional Mid-Atlantic dialects have " +
            "a raised pronunciation of the THOUGHT vowel. " +
            "This helps maintain a distinction between " +
            "words such as cot and caught. The pronunciation " +
            "varies among speakers and across generations.",

        source:
            "Clopper and Pisoni (2006). The Nationwide " +
            "Speech Project: A new corpus of American " +
            "English dialects.",

        sourceUrl:
            "https://doi.org/10.1016/j.specom.2005.09.010"
    }

];
