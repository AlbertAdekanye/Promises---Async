// function getUser() {
//   return [
//     {username: 'Albert', email: 'albert@example.com', id: '7' },
//     {username: 'tony', email: 'tony@example.com', id: '10' },
//   ];
// }

// function finUser(username) {
//   const users = getUser();
//   const user = users.find((user) => user.username === username);
//   return user;
// }
// console.log(findUser('tony'));


// function getUser(callback) {
//   setTimeout(() => {
//     callback([
//       { username: 'Albert', email: 'albert@example.com' },
//       { username: 'Tony', email: 'tony@example.com' },
//     ]);
//   }, 1000);
// }

// function findUser(username, callback) {
//   getUser((users) => {
//     const user = users.find((user) => user.username === username);
//     callback(user);
//   });
// }

// findUser('Albert', console.log);

// function getUsers() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve([
//         { username: 'Albert', email: 'albert@example.com' },
//         { username: 'Tony', email: 'tony@example.com' },
//       ]);
//     }, 1000);
//   });
// }

// const promise = getUsers();

// promise.then((users) => {
//   console.log(users);
// });


// simulate an error 
let success = true;

function getUsers() {
  return new Promise ((resolve, reject) => {
    setTimeout(()=>{
      if (success) {
        resolve([
          {username: 'Albert', email: 'albert@example.com '},
          {username: 'Tony', email: 'tony@example.com '},
        ]);
      }else {
        reject('Error: Unable to fetch users');
      }
    }, 1000);
  });
}

function onFulfilled(user) {
  console.log(user);
}
function onRejected(error) {
  console.log(error);
}

const promise = getUsers();
promise.then(onFulfilled, onRejected);
