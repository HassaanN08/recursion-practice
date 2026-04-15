const mergeSort = (arr, index1 = 0, index2 = 0) => {
    const length = arr.length;

    if (!Array.isArray(arr)) {
        return undefined;
    }

    if (length <= 1) {
        return arr;
    }

    let arr1 = [];
    let arr2 = [];

    let mergedArr = [];

    if (length % 2 == 0) {
        arr1.push(...arr.slice(0, (arr.length / 2)));
        arr2.push(...arr.slice((arr.length / 2), arr.length));
    } else {
        arr1.push(...arr.slice(0, ((arr.length + 1) / 2)));
        arr2.push(...arr.slice(((arr.length - 1) / 2) + 1, arr.length));
    }

    let mergedArr1 = mergeSort(arr1);
    let mergedArr2 = mergeSort(arr2);

    for (let i = 0; i < arr.length; i++) {
        
        if (mergedArr2[index2] > mergedArr1[index1]) {
            mergedArr.push(mergedArr1[index1]);
            index1++;
            continue;
        } else if (mergedArr2[index2] <= mergedArr1[index1]) {
            mergedArr.push(mergedArr2[index2]);
            index2++;
            continue;
        }

        if (!mergedArr1[index1]) {
            mergedArr.push(...mergedArr2.slice(index2, mergedArr2.length))
            break;
        } else if (!mergedArr2[index2]) {
            mergedArr.push(...mergedArr1.slice(index1, mergedArr1.length))
            break;
        }
    }

    return mergedArr;

}

export default mergeSort;