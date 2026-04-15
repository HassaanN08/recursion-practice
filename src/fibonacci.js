const fibs = (n) => {
    const arr = [];

    for (let i = 0; i < n; i++) {
        if (i < 2) {
            arr.push(i);
            continue;
        }
        arr.push(arr[i - 2] + arr[i - 1]);
    }

    return arr;
}

const fibsRec = (n) => {
    if (n == 1) {
        return [0];
    } else if (n == 2) {
        return [0, 1];
    }

    const arr = fibsRec(n - 1).map(item => item);

    arr.push(arr[n - 3] + arr[n - 2]);

    return arr;
}

export { fibs, fibsRec };