//      Program
// -------------------------
// Input        |   Output
// None         |  1 to 135

//i=1 , while i<135: print i -increase i by 1, end loop when i is 135

for (let i = 1; i < 135; i++) {
    console.log(i);
}

//        Program
// -------------------------
// Input        |   Output
// None         |  Odd numbers 1-135


//i=1, while i<135, if i is odd number, print i, increase i by 1, end loop when i is 135

for (let i = 1; i < 135; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}


//         Program
// -------------------------
// Input        |   Output
// None         | Number + running sum

//sum=0 , i=1, while i<135: add i to sum, print "number is: i sum: sum", increase i by 1, end loop when i is 135
let sum = 0;
for (let i = 1; i < 135; i++) {
    sum = sum + i;
    console.log(`number is: " + i + " sum: " + sum`);
}

//         Program
// -------------------------
// Input        |   Output
// Array X      |  All elements

// given array X, for each element in X, print element, end
let X = [1, 4, 2, 12];
for (let i = 0; i < X.length; i++) {
    console.log(X[i]);
}

//         Program
// -------------------------
// Input        |   Output
// Array X      |  Maximum value

// given array X, max=X[0], for each element in X, if element is greater than max,set max=element, print max, end
let x = [2,-3,-1];
let max = x[0];
for (let i = 0; i < x.length; i++) {
    if (x[i] > max) {
        max = x[i];
    }
}
console.log(max);


//         Program
// -------------------------
// Input        |   Output
// Array X      |  Average of values

// given array X, set sum=0, for each element in X, add element to sum, average=sum/length of X, print average, end
let x = [ 2, 1, 3];
let sum = 0;
for (let i = 0; i < x.length; i++) {
    sum += x[i];
}
let average = sum / x.length;
console.log(average);


//         Program
// -------------------------
// Input        |   Output
// Array X      |  No negatives (replaced with 0)

// given array X, for each element in X, if element is less than 0, set element to 0, print update array, end
let X = [2, -1, 4, -3];

for (let i = 0; i < X.length; i++) {
    if (X[i] < 0) {
        X[i] = 0;
    }
}

console.log(X);

//         Program
// -------------------------
// Input        |   Output
// Array X      |  Negatives as strings

// given array X, for each element in X,  element is less than 0, set element to string, print update array, end
let X = [2, -1, 4, -3];

for (let i = 0; i < X.length; i++) {
    if (X[i] < 0) {
        X[i] = X[i].toString();
    }
}

console.log(X);

