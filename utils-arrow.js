
/*
 * IT103 - Programming 1
 * WEEK 8 - Functions II
 * Laboratory 8 - Convert and Justify
 * Name: Leinard Rhenz Daomilas
 */

// 1. Arrow Function
const computeAverage = (a, b, c) => {
    if (
        typeof a !== 'number' ||
        typeof b !== 'number' ||
        typeof c !== 'number'
    ) {
        return 'Numbers only';
    }

    return Number(((a + b + c) / 3).toFixed(2));
};

// 2. Arrow Function
const formatName = (first, last) =>
    `${last.toUpperCase()}, ${first}`;

// 3. Named Function Declaration
// Kept as a declaration because the loop and counting logic
// are easier to understand with a named function.
function countPassing(scores, passingMark = 75) {
    let count = 0;

    for (const score of scores) {
        if (score >= passingMark) {
            count++;
        }
    }

    return count;
}

// TEST CASES
console.log(computeAverage(88, 92, 79));
console.log(formatName('Leinard Rhenz', 'Daomilas'));
console.log(countPassing([88, 62, 95, 74, 81]));

// ADDITIONAL TEST CASES
console.log(computeAverage(100, 100, 100));
console.log(computeAverage("hello", 90, 80));
console.log(countPassing([80, 85, 90], 85));
