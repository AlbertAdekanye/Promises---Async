// const p1 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     console.log('Promise 1 fulfilled');
//     resolve(1);
//   }, 1000);
// });

// const p2 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     console.log('Promise 2 fulfilled');
//     resolve(2);
//   }, 2000);
// });

// const p = Promise.any([p1, p2]);
// p.then((value) => {
//   console.log('Returned Promise');
//   console.log(value);
// });



// catch error reject 
const p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    console.log('Promise 1 rejected');
    reject('error1');
  }, 1000);
});

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    console.log('Promise 2 rejected');
    reject('error2');
  }, 2000);
});

const p = Promise.any([p1, p2]);
p.catch((e) => {
  console.log('Returned Promise');
  console.log(e, e.errors);
});