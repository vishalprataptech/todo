const input = document.getElementById('input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('list');

const body = document.querySelector('body')
const toggleButton = document.getElementById('toggle-btn')

body.classList.add('class','dark')

toggleButton.addEventListener('click',()=>{
  const value =  body.classList.toggle('dark')
   if(value){
    toggleButton.innerText = 'Toggle To Light'
   }else {
    toggleButton.innerText = 'Toggle To Dark'
   }
})

function addTodo() {
  const text = input.value.trim();
  if (text === '') return;

  const li = document.createElement('li');
  const removeBtn = document.createElement('button');

  li.textContent = text;
  removeBtn.type = 'button';
  removeBtn.textContent = '❌';

  li.append(removeBtn);
  list.appendChild(li);
  input.value = '';
}

addBtn.addEventListener('click', addTodo);

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    addTodo();
  }
});

// Removes ONLY the <li> that contains the clicked ❌ button
list.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn || !list.contains(btn)) return;

  const li = btn.closest('li');
  if (li) {
    li.remove();
  }
});

list.addEventListener('dblclick', (e) => {
  const li = e.target.closest('li');
  if (!li || !list.contains(li)) return;
  if (e.target.tagName === 'BUTTON') return;

  const removeBtn = li.querySelector('button');
  const currentText = Array.from(li.childNodes)
    .filter((node) => node !== removeBtn)
    .map((node) => node.textContent)
    .join('')
    .trim();

  const editInput = document.createElement('input');
  editInput.type = 'text';
  editInput.value = currentText;

  li.replaceWith(editInput);
  editInput.focus();

  let done = false;

  const finishEdit = (shouldSave) => {
    if (done) return;
    done = true;

    const newLi = document.createElement('li');
    const finalText = shouldSave
      ? editInput.value.trim() || currentText
      : currentText;

    newLi.append(document.createTextNode(finalText));
    if (removeBtn) {
      newLi.append(removeBtn);
    }
    editInput.replaceWith(newLi);
  };

  editInput.addEventListener('blur', () => finishEdit(true));
  editInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      finishEdit(true);
    } else if (event.key === 'Escape') {
      finishEdit(false);
    }
  });
});