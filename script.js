const newButton = document.querySelector('#new-book-btn')
const bookForm = document.querySelector('#book-form')
const cancel = document.querySelector('#cancel-btn')
const bookDialog = document.querySelector('#book-dialog')
const template = document.querySelector('template')
const display = document.querySelector('#library-container')


// Open Dialog
newButton.addEventListener('click', () => {
    bookDialog.showModal()
})

// Closes Dialog
cancel.addEventListener('click', () => {
    bookDialog.close()
})

// Remove Button and Read Button
display.addEventListener('click', (event) => {
    const card = event.target.closest('.book-card')
    const id = card.dataset.id
    const index = library.findIndex(book => book.id === id)

    // Remove Card
    if (event.target.classList.contains('remove-btn')) {
        console.log(event.target.closest('.book-card'))
        
        library.splice(index, 1)
        card.remove()
    }   
    // Toggle Read
    if (event.target.classList.contains('toggle-read-btn')) {
        const read = card.querySelector('.toggle-read-btn')
        if (read.textContent === 'Read') {
            read.textContent = 'Not read yet'
            library[index].read = false
        } else  {
            read.textContent = 'Read'
            library[index].read = true
        }
    }
})

// Form
bookForm.addEventListener('submit', (event) => {
    event.preventDefault()

    const title = document.querySelector('#title').value
    const author = document.querySelector('#author').value
    const pages = document.querySelector('#pages').value
    const read = document.querySelector('#read').checked

    const newBook = new book(title, author, pages, read)
    library.push(newBook)
    renderBook(newBook)

    bookForm.reset()   // clears the input fields
    bookDialog.close()
})

const library = [
    {id: crypto.randomUUID(), title: 'Dune', author: 'Herbert', pages: 412, read: true}
]

library.forEach(book => renderBook(book))

function book(title, author, pages, read) {
    this.id = crypto.randomUUID()
    this.title = title
    this.author = author
    this.pages = pages
    this.read = read
}

function renderBook(book) {
    const card = template.content.cloneNode(true)

    card.querySelector('.book-card').dataset.id = book.id
    card.querySelector('.book-title').textContent = book.title
    card.querySelector('.book-author').textContent = book.author
    card.querySelector('.book-pages').textContent = `${book.pages} pages`
    card.querySelector('.toggle-read-btn').textContent = book.read ? 'Read' : 'Not read yet'

    display.appendChild(card)
}




