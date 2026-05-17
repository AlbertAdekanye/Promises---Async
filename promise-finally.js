document.getElementById('fetchButton').addEventListener('click', () => {
  const loadingElement = document.getElementById('loading');
  const contentElement = document.getElementById('content');

  // Show loading and hide content
  loadingElement.classList.remove('hidden');
  contentElement.classList.add('hidden');

  // Make the API call to get posts
  fetch('https://jsonplaceholder.typicode.com/posts')
    .then((response) => response.json())
    .then((posts) => {
      // Render the posts
      const renderedPosts = posts
        .map((post) => {
          return `
            <div class="bg-blue-700 p-4 rounded-lg mb-4">
              <h1 class="font-bold text-lg mb-2">${post.title}</h1>
              <p class="text-white">${post.body}</p>
            </div>
            `;
        })
        .join('');

      // Show the posts
      contentElement.innerHTML = renderedPosts;
    })
    .catch((error) => {
      // Handle any errors
      contentElement.innerHTML = `
        <p class="text-red-400 font-semibold">
          Failed to load data
        </p>  
      `;
    })
    .finally(() => {
      // Hide loading and show content
      loadingElement.classList.add('hidden');
      contentElement.classList.remove('hidden');
    });
});
