async function recursiveFor(array, callback) {
    const arrayLength = array.length;
    async function recursiveFunction(index) {
        if (callback) {
            callback(array[index], index);
        }
        if (index < arrayLength - 1) {
            await recursiveFunction(index + 1)
        }
    }
    await recursiveFunction(0)
}


module.exports = recursiveFor;