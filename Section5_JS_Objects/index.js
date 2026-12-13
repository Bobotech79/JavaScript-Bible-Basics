// /**
//  * EXAMPLE 1 - Create object and modify its properties.
// */

// let myObject;

// myObject = {
//   a: 10,
//   b: "abc"
// };

// console.log(myObject);

// myObject.a = 15;
// console.log(myObject);

// myObject.c = true;
// console.log(myObject);

// delete myObject.b;
// console.log(myObject);

// console.log(myObject.a);


//----------------------------------------------//


/**
 * CHALLENGE 1
 * 
 * Create variable called "myPost".
 * Initial value should be {}
 * Add property called
 * "postTitle" and value "Object is reference type"
 * Add one more property "postLikes" with value 0
 * Add third property "shared"
 * and set its value to "false"
 * Increase value of the 
 * "postLikes" by 1
 * Delete property "shared"
 */

// let myPost = {};

// myPost.postTitle = "Object is reference type";
// myPost.postLikes = 0;
// myPost.shared = false;

// console.log(myPost);

// myPost.postLikes = myPost.postLikes + 1;

// console.log(myPost);

// delete myPost.shared;

// console.log(myPost);

//---------------------------------------------//

/**
 * EXAMPLE 2
 * 
 * Use "const" for object declaration
 */
// const myObject = {};
// myObject.a = true; // NO ERROR! Variable is not reassigned.

// console.log(myObject);

// myObject = {
//   a: true
// }; // Uncaught TypeError: Assignment to constant variable.