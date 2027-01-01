
const inp = document.querySelector('input')
const btn = document.querySelector('#btnadd')
const todoBox = document.querySelector('.todo-list')

btn.addEventListener('click', () => {
    const value = inp.value

    if (value.trim() === "") return;

    todoBox.innerHTML += `<div class="li">
        <h3>${value}</h3>
        <div>
            <button class="btn edit">Edit</button>
            <button class="btn del">Delete</button>
        </div>
    </div>`

    inp.value = ''
})
// Edit and Delete functionality using Event Delegation

todoBox.addEventListener('click', (e) => {

    // 1. Delete button click
    if (e.target.classList.contains('del')) {
        const todoItem = e.target.closest('.li')
        todoItem.remove()
    }
    // 2. Edit button click
    if (e.target.classList.contains('edit')) {

        const todoItem = e.target.closest('.li')
        const h3 = todoItem.querySelector('h3')

        // If text is already editable, save it
        if (h3.contentEditable === 'true') {
            h3.contentEditable = 'false'
            e.target.innerText = 'Edit'
        }
        else {
            // Make text editable
            h3.contentEditable = 'true'
            h3.focus()
            e.target.innerText = 'Save'
        }
    }
})
