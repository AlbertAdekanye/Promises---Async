let success = false;

function getUsers() {
  return new Promise ((resolve, reject) => {
    setTimeout(() => {
      if (success) {
        resolve([
          {username: 'Albert', email: 'albert@example.com'},
          {username: 'Tony', email: 'tony@example.com'},
        ]);
      } else {
        reject('Failed to fetch users');
      }
    }, 1000);
  });
}

const promise = getUsers();

promise.catch((error) => {
  console.log(error);
});


