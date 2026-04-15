const merge = (mergedArr1, mergedArr2, index1 = 0, index2 = 0, mergedArr = []) => {
    for (let i = 0; i < mergedArr1.length + mergedArr2.length; i++) {

        if (index1 >= mergedArr1.length) {
            mergedArr.push(...mergedArr2.slice(index2, mergedArr2.length))
            break;
        } else if (index2 >= mergedArr2.length) {
            mergedArr.push(...mergedArr1.slice(index1, mergedArr1.length))
            break;
        }
        
        if (mergedArr2[index2] > mergedArr1[index1]) {
            mergedArr.push(mergedArr1[index1]);
            index1++;
            continue;
        } else if (mergedArr2[index2] <= mergedArr1[index1]) {
            mergedArr.push(mergedArr2[index2]);
            index2++;
            continue;
        }
    }

    return mergedArr;
}

const mergeSort = (arr) => {

    if (!Array.isArray(arr)) {
        return undefined;
    }

    const length = arr.length;

    if (length <= 1) {
        return arr;
    }

    const mid = Math.floor(arr.length / 2);
    const arr1 = arr.slice(0, mid);
    const arr2 = arr.slice(mid);

    return merge(mergeSort(arr1), mergeSort(arr2));

}

export default mergeSort;