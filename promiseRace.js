const DATA_LOAD_TIME = 5000;

// fetch data
function getData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const message = `Data loaded in ${DATA_LOAD_TIME / 1000} seconds. `;
      resolve(message);
    }, DATA_LOAD_TIME);
  });
}

// show content 
function showContent(message) {
  document.querySelector('#message').textContent = message;
}

// time out
const TIMEOUT = 500;

function timeout() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject('Request taking too long...');
    }, TIMEOUT);
  });
}

// show loader
function showLoadingIndicator() {
  document.querySelector('#loader')
    .innerHTML = `<div class='flex justify-center mt-4'>
      <div class='w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin'></div>
    </div>`;
}

// hide loader
function hideLoaderIndicator() {
  document.querySelector('#loader').innerHTML = '';
}

// button
const btn = document.querySelector('#btnGet');

btn.addEventListener('click', () => {


  // reset UI
  reset();

  Promise.race([
    getData()
      .then((message) => {
        showContent(message);
        hideLoaderIndicator();
      }),

    timeout()
  ])
  .catch((error) => {
    showLoadingIndicator();
    console.log(error);
  });
});

// reset
function reset() {
  hideLoaderIndicator();
  showContent('');
}

