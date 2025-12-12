const prompt = require("prompt-sync")();

//1.დაწერეთ ფუნქცია, რომელიც პარამეტრად იღებს callback ფუქნციას და იძხებს მას 1 წამის შემდეგ.
//1. Write a function that takes a callback function as a parameter and calls it after 1 second.

function callBack(callback) {
  return setTimeout(callback, 1000);
}

callBack(() => console.log("Call me back"));

/*
2.დაწერეთ ფუქნცია, რომელიც არგუმენტად მიიღებს ორ რიცხვს და ორ ქოლბექ ფუქნციას. 
თუ პირველი რიცხვი მეტია მეორეზე, გამოიძახეთ პირველი ქოლბექი, თუარადა გამოიძხეთ მეორე 
ქოლბექ ფუნქცია.

2. Write a function that takes two numbers and two callback functions as arguments.
If the first number is greater than the second, call the first callback, otherwise call the second
callback function.
*/

function comparasion(x, y, callback1, callback2) {
  if (x > y) {
    return callback1();
  } else {
    return callback2();
  }
}

let x = 9;
let y = 7;

const firstOption = () => console.log("x is greater than y.");
const secondOption = () => console.log("y is greater than x.");

comparasion(x, y, firstOption, secondOption);

/*
3.დაწერეთ ფუნქცია, რომელიც პარამეტრებად იღებს მასივს, რიცხვს და callback ფუქნციას. 
callback ფუნქციის გამოძახების შემდეგ მასივში უნდა ჩაიფუშოს რიცხვი და დაბრუნოს განახლებული
მასივი. მინიშნება: callback ფუნქციას გამოძახებისას არგუმენტებად გაატანეთ მასივი და რიცხვი, 
რომელიც მასივში უნდა ჩაიფუშოს.,

3. Write a function that takes an array, a number, and a callback function as parameters.
After calling the callback function, the number should be inserted into the array and the updated
array should be returned. Hint: When calling the callback function, pass the array and the number that should be inserted into the array as arguments.,
*/

function newArr(arr, number, callback) {
  callback(arr, number);
  return arr;
}
let arr = [10, 20, 30, 40];
let number = 50;
let addNumber = (arr, number) => arr.push(number);

console.log(newArr(arr, number, addNumber));

//4.შექმენით ფრომისი, რომელიც დარეზოლვდება 2 წამის შემდეგ და გამოიტანს წარამტების შეტყობინებას.
//4. Create a promise that will resolve after 2 seconds and display a success message.

let num = Promise.resolve(19);

setTimeout(() => num.then((number) => console.log(`resolved ${number}`)), 2000);

// example with creating a promise

const promise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Promise resolved!");
  }, 2000);
});
promise.then((message) => console.log(message));

/*
5.შექმენით ფრომისი, რომელიც დარეზოლვდება ან დარეჯექთდება 3 წამის შემდეგ. დარეზოლვდეს 
თუ იუზერი სრულწლოვანია და დარეჯექთდეს - თუ არაა.,

5. Create a promise that will be resolved or rejected after 3 seconds. Resolved if the user 
is an adult and rejected if not.
*/

let userAge = 5;
let agePromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    if (userAge >= 18) {
      resolve("User is not underage.");
    } else {
      reject("User is underage!");
    }
  }, 3000);
});
agePromise
  .then((message) => console.log(message))
  .catch((error) => console.log(error));

/*
6 შექმენით ფრომისი, რომელიც დაარეზოლვებს შემთხვევების 50%-ში და დანარჩენ 50%-ში დაარეჯექთებს.
დაუმკლავდით ორივე ვარიანტს then და catch-ით.

6 Create a statement that resolves 50% of the time and rejects the other 50%.
Handle both options with then and catch.
*/
// example with Math.random()

let random = new Promise((resolve, reject) => {
  let randomNum = Math.random();
  randomNum >= 0.5 ? resolve("It's resolved") : reject("It's rejected");
});
random
  .then((message) => console.log(message))
  .catch((message) => console.error(message));

// example witg prompts
let userTestPromise = new Promise((resolve, reject) => {
  let testAnswer = prompt(
    "did you passed the test? answer with: i passed; or: i did not;"
  );
  if (testAnswer === "i passed") {
    resolve("user passed the test");
  } else {
    reject("user did not passed the test");
  }
});
userTestPromise
  .then((message) => console.log(message))
  .catch((message) => console.error(message));

let randomNumber = new Promise((resolve, reject) => {
  let number = Number(prompt("Enter the number"));

  if (number >= 10) {
    resolve("It's resolved");
  } else {
    reject("It's rejected");
  }
});
randomNumber
  .then((message) => console.log(message))
  .catch((message) => console.error(message));

/*
7.შექმენით Promise Chain (მინიმუმ 3 ფრომისით), სადაც თითოეული დარეზოლვდება 1 წამში და 
გამოიტანს განსხვავებულ წარმატების შეტყობინებებს.

7. Create a Promise Chain (with at least 3 promises), where each will resolve in 1 second and
will return a different success message.
*/

let userNumber = new Promise((resolve, reject) => {
  let number = 9;
  if (number <= 10) {
    setTimeout(() => resolve("yes number is lees than 10"), 1000);
  } else {
    setTimeout(() => reject("wrong number"), 1000);
  }
});

userNumber
  .then((message) => {
    console.log(message);
    return new Promise((resolve, reject) => {
      let number = 9;
      if (number > 5) {
        setTimeout(() => resolve("yes number is higher than 5"), 1000);
      } else {
        setTimeout(() => reject("wrong number"), 1000);
      }
    });
  })
  .then((message) => {
    console.log(message);
    return new Promise((resolve, reject) => {
      let number = 9;
      if (number > 5) {
        setTimeout(() => resolve("Well done!"), 1000);
      } else {
        setTimeout(() => reject("wrong number"), 1000);
      }
    });
  })
  .then((message) => console.log(message))
  .catch((message) => console.error(message));

/*
8. შექმენით ორი ფრომისი. პირველმა დაარეზოლვოს რიცხვი და მეორემ დარეზოლვებული 
რიცხვი გაამრავლოს 2-ზე. გამოიყენეთ promise chaining.,

8. Create two promises. The first one resolves a number and the second one multiplies the resolved
number by 2. Use promise chaining.,
*/

let numberPromise = new Promise((resolve, reject) => {
  return resolve(9);
});
numberPromise
  .then((number) => {
    console.log(number);
    return new Promise((resolve, reject) => {
      return resolve(number * 2);
    });
  })
  .then((message) => console.log(message));

/*
9.დაწერეთ პროგრამა, რომელიც მომხმარებელს შეეკითხება დადებით რიცხვს და დაითვლის მაგ რიცხვამდე. 
თითოეული რიცხვი უნდა გამოკონსოლდეს 1 წამის ინტერვალით.,

9.Write a program that asks the user for a positive number and counts up to that number.
Each number should be output at 1 second intervals.,
*/

function positiveNumber() {
  let counter = 1;
  let number = Number(prompt("Enter a positive number:"));

  if (isNaN(number)) {
    console.log("Wrong Input");
    return;
  }

  let interval = setInterval(() => {
    console.log(counter);
    counter++;
    if (counter > number) {
      clearInterval(interval);
    }
  }, 1000);
}

positiveNumber();

/*
10 დაწერეთ პროგრამა, რომელიც მომხმარბელს შეეკითხება თავისი გითჰაბის იუზერნეიმს და წამოიღებს მის 
ინფორმაციას გითჰაბის API-დან. API ლინკი - https://api.github.com/users/[username].
ჯერ გამოიყენეთ then/catch და შემდეგ async/await.

10 Write a program that prompts a user for their GitHub username and retrieves their
information from the GitHub API. API link - https://api.github.com/users/[username].
First use then/catch and then async/await.
*/

let userName = prompt("Enter your github username");

function githubUser(username) {
  let userName = prompt("Enter your github username");
  fetch(`https://api.github.com/users/${userName}`)
    .then((response) => {
      return response.json();
    })
    .then((data) => console.log(data))
    .catch((error) => console.log(error));
}
githubUser();

async function fetchData(username) {
  const response = await fetch(`https://api.github.com/users/${username}`);
  const data = await response.json();
  console.log(data);
}

fetchData(userName);

/*
11 დაწერეთ პროგრამა, რომელსაც API-დან მოაქვს ორი განსხვავებული ინფორმაცია და დაბეჭდოს, 
როდესაც ორივეს მიიღებს,

11 Write a program that fetches two different pieces of information from an API and prints,
when it receives both,
*/

Promise.all([
  fetch("https://jsonplaceholder.typicode.com/posts/9"),
  fetch("https://jsonplaceholder.typicode.com/posts/7"),
])
  .then((responses) => {
    return Promise.all(responses.map((response) => response.json()));
  })
  .then((data) => console.log(data));

/*
12.დაწერეთ პროგრამა, რომელიც API-დან წამოიღებს სამ განსხვავებულ დატას და დაბეჭდავს იმას, 
რომელსაც ყველაზე მალე მიიღებს.,

12.Write a program that retrieves three different data items from an API and prints the one it receives the fastest.,
*/

let linkAPI = [
  "https://jsonplaceholder.typicode.com/posts/9",
  "https://jsonplaceholder.typicode.com/posts/8",
  "https://jsonplaceholder.typicode.com/posts/7",
];

Promise.race(linkAPI.map((link) => fetch(link)))
  .then((response) => {
    return response.json();
  })
  .then((data) => console.log(data));
