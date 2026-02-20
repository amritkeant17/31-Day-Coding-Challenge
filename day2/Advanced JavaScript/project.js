const getPosts = async () => {
  try {
    let res = await fetch("https://jsonplaceholder.typicode.com/posts");
    let posts = await res.json();

    let firstFive = posts.slice(0, 5);

    let titles = firstFive.map(post => post.title);

    console.log(titles);

  } catch (error) {
    console.log(error);
  }
};

getPosts();