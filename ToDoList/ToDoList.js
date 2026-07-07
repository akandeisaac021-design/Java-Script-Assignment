let bookList = document.getElementById("book-list");
let addBookForm = document.querySelector("#add-book");
const ulTag = document.querySelector("ul");

// Load tasks from local storage when the page opens
document.addEventListener("DOMContentLoaded", loadTasks);

bookList.addEventListener("click", (event) => {
    if (event.target.className === "delete") {
        let li = event.target.parentElement;
        li.remove();
        saveTasks(); // Save updated list to local storage
    }
});

// 2. Handle Adding New Tasks
addBookForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let inputValue = document.querySelector("#add-book input").value.trim();

    if (!inputValue) {
        alert("Oga get sense, then add a task");
        return;
    }

    createTaskElement(inputValue);
    saveTasks(); // Save updated list to local storage
    addBookForm.reset();
});

// Helper function to build and append a task row
function createTaskElement(taskText) {
    let liTag = document.createElement("li");
    let firstSpanTag = document.createElement("span");
    let secondSpanTag = document.createElement("span");

    firstSpanTag.classList.add("name");
    secondSpanTag.classList.add("delete");

    firstSpanTag.textContent = taskText;
    secondSpanTag.textContent = "delete";

    liTag.appendChild(firstSpanTag);
    liTag.append(secondSpanTag);
    ulTag.append(liTag);
}

// 3. Local Storage Functions
function saveTasks() {
    const tasks = [];
    const taskSpans = bookList.querySelectorAll('.name');
    
    taskSpans.forEach(span => {
        tasks.push(span.textContent);
    });
    
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

function loadTasks() {
    const storedTasks = localStorage.getItem("myTasks");
    
    if (storedTasks) {
        // Clear the hardcoded tasks in HTML to prevent duplicates
        ulTag.innerHTML = "";
        
        const tasks = JSON.parse(storedTasks);
        tasks.forEach(task => {
            createTaskElement(task);
        });
    }
}

// 4. Handle Searching/Filtering Tasks
const searchInput = document.querySelector('#search-tasks input');

searchInput.addEventListener('keyup', (event) => {
    const searchString = event.target.value.toLowerCase().trim();
    const books = bookList.querySelectorAll('li');

    books.forEach((book) => {
        const bookTitleSpan = book.querySelector('.name');

        if (bookTitleSpan) {
            const bookTitle = bookTitleSpan.textContent.toLowerCase();

            if (bookTitle.includes(searchString)) {
                book.style.display = "block";
            } else {
                book.style.display = "none";
            }
        }
    });
});
