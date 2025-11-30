const thaeaderOne = document.getElementById("tableHeaderone");
const thaeadertwo = document.getElementById("tableHeadertwo");
const thaeaderThree = document.getElementById("tableHeaderthree");

const tbodyone = document.getElementById("tableBodyone");
const tbodytwo = document.getElementById("tableBodytwo");
const tbodythree = document.getElementById("tableBodythree");

const btn = document.getElementById("loadDataBtn");

// EventListener On the button element
btn.addEventListener("click", () => {
  btn.disabled = true;
  btn.innerText = "Loading...";

  promiseAPI1()
    .then(() => promiseAPI2())
    .then(() => promiseAPI3())
    .catch((err) => alert("Error: " + err))
    .finally(() => {
      btn.innerText = "Loaded ";
      btn.disabled = false;
    });
});

// here is  promiseAPI1
function promiseAPI1() {
  return new Promise((resolve, reject) => {
    setTimeout(async () => {
      try {
        const data = await fetch("https://dummyjson.com/posts").then((res) =>
          res.json()
        );
        renderPosts(data.posts);
        resolve();
      } catch (err) {
        reject(err);
      }
    }, 1000);
  });
}

// here is  promiseAPI2
function promiseAPI2() {
  return new Promise((resolve, reject) => {
    setTimeout(async () => {
      try {
        const data = await fetch("https://dummyjson.com/products").then((res) =>
          res.json()
        );
        renderProducts(data.products);
        resolve();
      } catch (err) {
        reject(err);
      }
    }, 2000);
  });
}

// here is  promiseAPI3

function promiseAPI3() {
  return new Promise((resolve, reject) => {
    setTimeout(async () => {
      try {
        const data = await fetch("https://dummyjson.com/todos").then((res) =>
          res.json()
        );
        renderTodos(data.todos);
        resolve();
      } catch (err) {
        reject(err);
      }
    }, 3000);
  });
}

//renderFunctions

// POSTS
function renderPosts(posts) {
  thaeaderOne.innerHTML = `
    <tr>
      <th>ID</th>
      <th>Title</th>
      <th>Body</th>
      <th>Tags</th>
      <th>Likes</th>
      <th>Dislikes</th>
      <th>Views</th>
      <th>User ID</th>
    </tr>
  `;

  tbodyone.innerHTML = "";

  posts.forEach((post) => {
    const tagsHTML = post.tags
      .map((tag) => `<span class="tag">${tag}</span>`)
      .join("");

    tbodyone.insertAdjacentHTML(
      "beforeend",
      `
      <tr>
        <td>${post.id}</td>
        <td>${post.title}</td>
        <td>${post.body}</td>
        <td>${tagsHTML}</td>
        <td>${post.reactions.likes}</td>
        <td>${post.reactions.dislikes}</td>
        <td>${post.views}</td>
        <td>${post.userId}</td>
      </tr>`
    );
  });
}

// PRODUCTS
function renderProducts(products) {
  thaeadertwo.innerHTML = `
    <tr>
      <th>ID</th>
      <th>Title</th>
      <th>Price</th>
      <th>Rating</th>
      <th>Brand</th>
      <th>Category</th>
      <th>Stock</th>
      <th>Tags</th>
      <th>Thumbnail</th>
    </tr>
  `;

  tbodytwo.innerHTML = "";

  products.forEach((product) => {
    const tagsHTML = product.tags
      .map((tag) => `<span class="tag">${tag}</span>`)
      .join("");

    tbodytwo.insertAdjacentHTML(
      "beforeend",
      `
      <tr>
        <td>${product.id}</td>
        <td>${product.title}</td>
        <td>$${product.price}</td>
        <td>${product.rating}</td>
        <td>${product.brand}</td>
        <td>${product.category}</td>
        <td>${product.stock}</td>
        <td>${tagsHTML}</td>
        <td><img src="${product.thumbnail}" class="thumb" /></td>
      </tr>`
    );
  });
}

// TODOS
function renderTodos(todos) {
  thaeaderThree.innerHTML = `
    <tr>
      <th>ID</th>
      <th>Todo</th>
      <th>Completed</th>
      <th>User ID</th>
    </tr>
  `;

  tbodythree.innerHTML = "";

  todos.forEach((todo) => {
    tbodythree.insertAdjacentHTML(
      "beforeend",
      `
      <tr>
        <td>${todo.id}</td>
        <td>${todo.todo}</td>
        <td class="${todo.completed ? "done" : "pending"}">
          ${todo.completed ? "✔️ Yes" : "❌ No"}
        </td>
        <td>${todo.userId}</td>
      </tr>`
    );
  });
}
