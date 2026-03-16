let booksList = [];

function Book(id, title, src, author, pages, blurb) {
  return {
    id: id,
    title: title,
    img: src,
    author: author,
    pages: pages,
    blurb: blurb,
    read: false,
  };
}

function createBookHTML(bookObj) {
  let book = document.createElement("div");
  book.classList.add("book");
  book.id = bookObj.id;

  let holder = document.createElement("div");
  holder.classList.add("thumbnail-holder");

  let img = document.createElement("img");
  img.classList.add("thumbnail");
  img.src = bookObj.img;

  holder.append(img);
  book.append(holder);

  let p1 = document.createElement("p");
  p1.classList.add("book-name");
  p1.textContent = bookObj.title;
  book.append(p1);

  let p2 = document.createElement("p");
  p2.classList.add("book-author");
  p2.textContent = bookObj.author;
  book.append(p2);

  let p3 = document.createElement("p");
  p3.classList.add("book-pages");
  let textNode = document.createTextNode(bookObj.pages.toString());

  let span = document.createElement("span");
  span.classList.add("material-icons");
  span.textContent = "feed";

  p3.append(span, textNode);
  book.append(p3);

  let p4 = document.createElement("p");
  p4.classList.add("book-blurb");
  p4.textContent = bookObj.blurb;

  book.append(p4);

  let d = document.createElement("div");
  d.classList.add("book-actions");
  let btn1 = document.createElement("button");
  btn1.classList.add("book-mark-read");

  let span1 = document.createElement("span");
  span1.classList.add("material-icons");
  span1.textContent = "visibility";

  if (bookObj.read) {
    btn1.classList.add("read");
  }
  btn1.append(span1);

  let btn2 = document.createElement("button");
  btn2.classList.add("book-delete");

  let span2 = document.createElement("span");
  span2.classList.add("material-icons");
  span2.textContent = "delete";
  btn2.append(span2);

  btn1.addEventListener("click", () => {
    booksList = booksList.map((b) => {
      if (b.id == bookObj.id) {
        b.read = !b.read;
      }
      return b;
    });
    renderLibrary();
  });

  btn2.addEventListener("click", () => {
    booksList = booksList.filter((b) => b.id != bookObj.id);
    renderLibrary();
  });

  d.append(btn1, btn2);
  book.append(d);
  return book;
}

const new_btn = document.querySelector(".new-book");
const form = document.querySelector("#new-book-form");
new_btn.addEventListener("click", () => {
  form.classList.toggle("active");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const id = crypto.randomUUID();
  const src = URL.createObjectURL(data.get("img"));
  const author = data.get("author");
  const title = data.get("title");
  const pages = data.get("pages");
  const blurb = data.get("blurb");
  let book = new Book(id, title, src, author, pages, blurb);
  booksList.push(book);

  renderLibrary();

  form.classList.toggle("active");
});

function renderLibrary() {
  let books = document.querySelector(".books");
  books.remove();

  books = document.createElement("div");
  books.classList.add("books");

  for (let i = 0; i < booksList.length; i++) {
    books.append(createBookHTML(booksList[i]));
  }
  let main = document.querySelector(".main");
  main.append(books);
}
