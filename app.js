let books = [];

let editIndex = -1;

let bookForm = document.getElementById("bookForm");

let bookTitle = document.getElementById("bookTitle");
let authorName = document.getElementById("authorName");
let category = document.getElementById("category");
let isbn = document.getElementById("isbnNumber");
let publicationYear = document.getElementById("publicationYear");
let availabilityStatus = document.getElementById("availabilityStatus");

let bookList = document.getElementById("bookList");
let errorMassage = document.getElementById("errorMassage");
let submitButton = document.getElementById("submitButton");

let savedBooks = localStorage.getItem("books");

if (savedBooks !== null) {

    books = JSON.parse(savedBooks);

}

displayBooks();

bookForm.addEventListener("submit", function(event ) {

event.preventDefault();

let title = bookTitle.value.trim();
let author = authorName.value.trim();
let bookCategory = category.value.trim();
let bookIsbn = isbn.value.trim();
let year = publicationYear.value.trim();
let status = availabilityStatus.value;



if (
        title === "" ||
        author === "" ||
        bookCategory === "" ||
        bookIsbn === "" ||
        year === "" ||
        status === ""
    ) {
         errorMassage.innerText = "Please fill all fields.";

        return;
    }

    errorMassage.innerText = "";

let book = {

        title: title,
        author: author,
        category: bookCategory,
        isbn: bookIsbn,
        year: year,
        status: status

    };

if (editIndex === -1) {

    books.push(book);

}else{

    books[editIndex] = book;

    editIndex = -1;

    submitButton.innerText = "Add Book";

}

localStorage.setItem("books", JSON.stringify(books));
 
 displayBooks();
 
  bookForm.reset();
});

function displayBooks() {

    bookList.innerHTML = "";

    if (books.length === 0) {

        bookList.innerHTML = `
            <tr>
                <td colspan="7" class="empty-state">
                    <div class="empty-icon">📖</div>
                    <strong>No books added yet</strong>
                    <span>Add your first book using the form above.</span>
                </td>
            </tr>
        `;

        return;
    }


    
    books.forEach(function(book, index) {

        
        let row = document.createElement("tr");


        
        row.innerHTML = `

            <td>${book.title}</td>

            <td>${book.author}</td>

            <td>${book.category}</td>

            <td>${book.isbn}</td>

            <td>${book.year}</td>

            <td>${book.status}</td>

            <td>

                <button
                    class="edit-button"
                    onclick="editBook(${index})">
                    Edit
                </button>

                <button
                    class="delete-button"
                    onclick="deleteBook(${index})">
                    Delete
                </button>

            </td>

        `;


        bookList.appendChild(row);

    });

}




function deleteBook(index) {

    
    books.splice(index, 1);


    
    localStorage.setItem("books", JSON.stringify(books));


    displayBooks();

}

function editBook(index) {

    let book = books[index];

    bookTitle.value = book.title;
    authorName.value = book.author;
    category.value = book.category;
    isbn.value = book.isbn;
    publicationYear.value = book.year;
    availabilityStatus.value = book.status;

    editIndex = index;

    submitButton.innerText = "Update Book";
}


// console.log(displayBooks);