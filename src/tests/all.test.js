import { fibs, fibsRec } from "../fibonacci.js";
import mergeSort from "../mergeSort.js";

test('Returns the first 8 numbers in the fibonacci sequence', () => {
    expect(fibs(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    expect(fibsRec(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
})

test('Returns the first 2 numbers in the fibonacci sequence', () => {
    expect(fibs(2)).toEqual([0, 1]);
    expect(fibsRec(2)).toEqual([0, 1]);
})

test('Returns the first number in the fibonacci sequence', () => {
    expect(fibs(1)).toEqual([0]);
    expect(fibsRec(1)).toEqual([0]);
})

test('Empty return empty', () => {
    expect(mergeSort([])).toEqual([]);
})

test('Single returns single', () => {
    expect(mergeSort([73])).toEqual([73]);
})

test('Sorted returns sorted', () => {
    expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
})

test('Unsorted returns sorted', () => {
    expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
})

test('Large unsorted returns sorted', () => {
    expect(mergeSort([105, 79, 100, 110])).toEqual([79, 100, 105, 110]);
})