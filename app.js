// // Q 1
// for (var i = 1; i <= 5; i++) {
//     console.log('Hello World');
// }

// // Q 2
// for (var i = 1; i <= 10; i++) {
//     console.log(i);
// }

// // Q 3
// // var table = Number(prompt('Konsa table print karna ha'));
// // var tableLength = Number(prompt('Kaha tak table print karna ha'));

// // for  (var i = 1; i <= tableLength; i++) {
// //     console.log(table + ' x ' + i + ' = ' + (i * table));
// // }

// // Q 4
// var mobile = ['Nokia', 'Samsung', 'Apple', 'Sony', 'Huawei'];
// for (var i = 0; i < mobile.length; i++) {
//     console.log(mobile[i]);
// }

// // Q 5
// var fruits = ['apple', 'banana', 'mango', 'orange', 'strawberry'];
// for (var i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);
// }
// var indexNo = ['Element at index 0 is apple',
//     'Element at index 1 is banana',
//     'Element at index 2 is mango',
//     'Element at index 3 is orange',
//     'Element at index 4 is strawberry'];
// for (var i = 0; i < indexNo.length; i++) {
//     console.log(indexNo[i]);

// }

// // Q 7
// console.log('Counting:');
// for (var i = 1; i <= 15; i++) {
//     console.log(i);
// }
// console.log('Reverse Counting:');
// for (var i = 10; i > 0 ; i--) {
//     console.log(i);
// }
// console.log('Even:');
// for (var i = 0; i <= 20; i += 2) {
//     console.log(i);
// }
// console.log('Odd:');
// for (var i = 1; i <= 19; i += 2) {
//     console.log(i);
// }
// console.log('Series:');
// for (var i = 2; i <= 20; i += 2) {
//     console.log(i + "k");
// }

// // Q 8
// // var snacks = ['cake', 'apple pie', 'cookie', 'chips', 'patties'] ;
// // var userInput = prompt('Enter any snack of index no ?');
// // var isItemFound = false;
// // var indexNo = '';

// // for (var i = 0; i < snacks.length; i++) {
// //     if (snacks[i] == userInput) {
// //         isItemFound = true;
// //         indexNo = i;
// //         break;
// //     }
// // }

// // if (isItemFound == true) {
// //     console.log('Item is available at index no' + indexNo);
// // }

// // else{
// //     console.log('Item is not Found');
// // }

// // Q 9
// var arr = [24, 53, 78, 91, 12];
// var largest = 1;

// for (var i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
//     if (arr[i] > largest) {
//         largest = arr[i];
//     }
// }
// console.log('Array itams: 24 , 53 , 78 , 91 , 12');
// console.log("Largest number is: " + largest);


// // Q 10
// var arr = [24, 53, 78, 91, 12];

// var smallest = arr [0];

// for (var i = 1; i < arr.length; i++) {
//     if (arr[i] < smallest) {
//         smallest = arr[i];
//     }
// }

// console.log('Array itams: 24 , 53 , 78 , 91 , 12');
// console.log("Smallest Number is: " + smallest);

// // Q 11
// var arr = [24, 53, 78, 91, 12];
// var largest = 1;

// for (var i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
//     if (arr[i] > largest) {
//         largest = arr[i];
//     }
// }
// console.log('Array itams: 24 , 53 , 78 , 91 , 12');
// console.log("Largest number is: " + largest);

// var arr = [24, 53, 78, 91, 12];
// var smallest = arr [0];

// for (var i = 1; i < arr.length; i++) {
//     if (arr[i] < smallest) {
//         smallest = arr[i];
//     }
// }

// console.log("Smallest Number is: " + smallest);

// // Q 12
// for (var i = 0; i <= 100; i = i + 5){
//     console.log(i);
// }

// // Q 13
// // console.log('Students:');
// // var students = ["Ali", "Sami", "Taha", "Inam"];
// // for (var i = 0; i < students.length; i++) {
// //     console.log(students[i]);
// // }
// // console.log('Scores:');
// // var scores  = [58, 73, 89, 90]; 
// // for (var i = 0; i < scores.length; i++) {
// //     console.log(scores[i]);
// // }

// // Q 14
// // var scores =[12 , 45 , 3 , 22 , 34 , 50];
// // var stoploop = prompt('Enter any value from the given array');

// // for (var i = 0; i < scores.length; i++) {
// //     console.log(scores[i]);
// //     if (scores[i] == stoploop) {
// //         break;
// //     }
// // }

// // Q 15
// var arr = [ [1 ,2 ,3] , [4 ,5 ,6] , [7 ,8 ,9] ];
// for (var i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
// } 

// // Q 16
// for (var i = 5; i >= 0; i = i -0.5) {
//     console.log(i);
// }

// Q 17
// for (var i = 0; i <= 20; i++) {
//     if (i % 2 === 0) {
//         console.log(i + " is even");
//     } 
//     else {
//         console.log(i + " is odd");
//     }

// }

// // Q 18
// var product = 1;
// for (var i = 1; i <= 7; i +=2) {
//     if (i % 2 != 0) {
//         console.log(i);
//         product = product *i;
//     }
// }

// console.log('Product:' + ' ' + product);

// Q 19
// var str = '*******';
// for (var i = 1; i <= 7; i++) {
//     console.log(str);
//     str = str.slice(1);
// }

// // Q 20 a
// var str = "*****";
// for (var i = 1; i <= 4; i++) {
//     console.log(i + ' ' + str);
// }

// // Q 20 b
// var str = '*';
// for (var i = 1; i <= 5; i++) {
//     console.log(str);
//     str = str + '*';
// }

// // Q 20 c
// var str = '*****';
// for (var i = 1; i <= 5; i++) {
//     console.log(str);
//     str = str.slice(1);
// }
