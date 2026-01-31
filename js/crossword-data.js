/**
 * Crossword Puzzle Data for Nuria
 * 18 Famous Catalans for a 22-year-old from Barcelona
 * Made with love by Cam ❤️
 * 
 * PROPER CROSSWORD NUMBERING:
 * - Numbers assigned by position (top-to-bottom, left-to-right)
 * - Cells starting both ACROSS and DOWN share the same number
 * 
 * Starting positions sorted:
 * 1.  (0,0)  - GAUDI across, GASOL down
 * 2.  (0,3)  - DALI down
 * 3.  (3,14) - FERRAN down
 * 4.  (4,2)  - GUARDIOLA across, GAVI down
 * 5.  (4,9)  - LAMINE across
 * 6.  (4,10) - ALBA down
 * 7.  (5,1)  - PEDRI down
 * 8.  (5,3)  - MESSI across, MIRO down
 * 9.  (6,8)  - AITANA down
 * 10. (7,5)  - XAVI across
 * 11. (8,8)  - TAPIES across
 * 12. (8,13) - SERGI down
 * 13. (9,0)  - PIQUE across, PUYOL down
 * 14. (11,1) - ROSALIA across
 */

const CROSSWORD_DATA = {
    gridSize: { rows: 14, cols: 15 },
    
    words: [
        // ========== ACROSS (8 words) ==========
        {
            word: "GAUDI",
            clue: "Architect of the Sagrada Familia and Park Güell",
            direction: "across",
            row: 0,
            col: 0,
            number: 1
        },
        {
            word: "GUARDIOLA",
            clue: "FC Barcelona's legendary bald coach who won the treble",
            direction: "across",
            row: 4,
            col: 2,
            number: 4
        },
        {
            word: "LAMINE",
            clue: "Teenage wonderkid from La Masia, youngest Barça goalscorer",
            direction: "across",
            row: 4,
            col: 9,
            number: 5
        },
        {
            word: "MESSI",
            clue: "The GOAT who wore number 10 at Camp Nou for 21 years",
            direction: "across",
            row: 5,
            col: 3,
            number: 8
        },
        {
            word: "XAVI",
            clue: "Midfield maestro with incredible vision, now Barça's coach",
            direction: "across",
            row: 7,
            col: 5,
            number: 10
        },
        {
            word: "TAPIES",
            clue: "Abstract artist with a museum on Carrer d'Aragó",
            direction: "across",
            row: 8,
            col: 8,
            number: 11
        },
        {
            word: "PIQUE",
            clue: "Tall defender who founded the Kings League",
            direction: "across",
            row: 9,
            col: 0,
            number: 13
        },
        {
            word: "ROSALIA",
            clue: "Grammy-winning queen of 'Malamente' and 'Motomami'",
            direction: "across",
            row: 11,
            col: 1,
            number: 14
        },
        
        // ========== DOWN (10 words) ==========
        {
            word: "GASOL",
            clue: "NBA champion basketball legend from Sant Boi de Llobregat",
            direction: "down",
            row: 0,
            col: 0,
            number: 1
        },
        {
            word: "DALI",
            clue: "Surrealist painter with the famous mustache from Figueres",
            direction: "down",
            row: 0,
            col: 3,
            number: 2
        },
        {
            word: "FERRAN",
            clue: "Chef who made elBulli the world's best restaurant",
            direction: "down",
            row: 3,
            col: 14,
            number: 3
        },
        {
            word: "GAVI",
            clue: "Young midfielder who won the Golden Boy award",
            direction: "down",
            row: 4,
            col: 2,
            number: 4
        },
        {
            word: "ALBA",
            clue: "Fast left-back Jordi who played with Messi for years",
            direction: "down",
            row: 4,
            col: 10,
            number: 6
        },
        {
            word: "PEDRI",
            clue: "Canary Islander prodigy wearing number 8 at Barcelona",
            direction: "down",
            row: 5,
            col: 1,
            number: 7
        },
        {
            word: "MIRO",
            clue: "Artist famous for the colorful star in the Caixa logo",
            direction: "down",
            row: 5,
            col: 3,
            number: 8
        },
        {
            word: "AITANA",
            clue: "Pop star who rose to fame on Operación Triunfo 2017",
            direction: "down",
            row: 6,
            col: 8,
            number: 9
        },
        {
            word: "SERGI",
            clue: "Versatile player ___ Roberto, La Masia graduate",
            direction: "down",
            row: 8,
            col: 13,
            number: 12
        },
        {
            word: "PUYOL",
            clue: "Captain with the iconic curly hair who never gave up",
            direction: "down",
            row: 9,
            col: 0,
            number: 13
        }
    ]
};

// Helper function to get across words
function getAcrossWords() {
    return CROSSWORD_DATA.words
        .filter(w => w.direction === "across")
        .sort((a, b) => a.number - b.number);
}

// Helper function to get down words  
function getDownWords() {
    return CROSSWORD_DATA.words
        .filter(w => w.direction === "down")
        .sort((a, b) => a.number - b.number);
}

// Export for use in game.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CROSSWORD_DATA, getAcrossWords, getDownWords };
}
