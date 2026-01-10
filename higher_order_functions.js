
function callbackFunction(){
    console.log('I am  a callback function');
}

function higherOrderFunction(func) {
    console.log('I am higher order function')
    return func()
}

higherOrderFunction(callbackFunction)

const radius = [1, 2, 3]

const area = function (radius) {
    return Math.PI * radius * radius;
}

const diameter = function (radius) {
    return 2 * radius
}

const calculate = function (radius, logic) {
    const output = []

    for (let i = 0; i < radius.length; i++){
        output.push(logic(radius[i]))
    }

    return output;
}

console.log(calculate(radius, area));
console.log(calculate(radius, diameter));


//Here is map itself is a hof since it uses callback function
const arr = [1, 2, 3, 4, 5];
const output = arr.map((num) => num += 10)
console.log(arr); // [1, 2, 3, 4, 5]
console.log(output);

const sum = arr.reduce((total, num) => total + num, 0)

console.log(sum)