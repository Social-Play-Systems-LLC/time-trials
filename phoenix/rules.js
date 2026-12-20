'use strict';
/*
 * Time Trials, the CrossQuest minigame, as plain game rules.
 * Ten rounds. Each round shows five characters. Tap the kind asked for:
 * a vowel, a consonant, or a number. One shared 15 second clock.
 */
var TimeTrials = (function () {
    var VOWELS = ['A', 'E', 'I', 'O', 'U'];
    var CONSONANTS = ['B', 'C', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'Q', 'R', 'S', 'T', 'V', 'W', 'X', 'Y', 'Z'];
    var NUMBERS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];
    var TYPES = ['VOWEL', 'CONSONANT', 'NUMBER'];
    var ROUNDS = 10;
    var TIME_MS = 15000;

    function pick(list, random) {
        return list[Math.floor(random() * list.length)];
    }

    function symbolFor(type, random) {
        if (type === 'VOWEL') return pick(VOWELS, random);
        if (type === 'NUMBER') return pick(NUMBERS, random);
        return pick(CONSONANTS, random);
    }

    function shuffle(items, random) {
        for (var i = items.length - 1; i > 0; i--) {
            var j = Math.floor(random() * (i + 1));
            var tmp = items[i];
            items[i] = items[j];
            items[j] = tmp;
        }
        return items;
    }

    function buildOptions(random) {
        var options = [
            { symbol: symbolFor('VOWEL', random), type: 'VOWEL' },
            { symbol: symbolFor('CONSONANT', random), type: 'CONSONANT' },
            { symbol: symbolFor('NUMBER', random), type: 'NUMBER' }
        ];
        while (options.length < 5) {
            var type = pick(TYPES, random);
            options.push({ symbol: symbolFor(type, random), type: type });
        }
        return shuffle(options, random);
    }

    function createRun(random) {
        random = random || Math.random;
        var rounds = [];
        for (var i = 0; i < ROUNDS; i++) {
            rounds.push({
                directive: pick(TYPES, random),
                options: buildOptions(random)
            });
        }
        return { rounds: rounds, index: 0, cleared: 0 };
    }

    function directiveText(type) {
        if (type === 'VOWEL') return 'Find the vowel';
        if (type === 'NUMBER') return 'Find the number';
        return 'Find the consonant';
    }

    function choiceIsCorrect(round, choice) {
        if (!round || choice < 0 || choice >= round.options.length) return false;
        return round.options[choice].type === round.directive;
    }

    return {
        ROUNDS: ROUNDS,
        TIME_MS: TIME_MS,
        createRun: createRun,
        directiveText: directiveText,
        choiceIsCorrect: choiceIsCorrect
    };
})();

if (typeof module !== 'undefined') module.exports = TimeTrials;
