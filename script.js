function addTask(){
    let inputs = document.getElementById('taskInput').value.trim();
    if (inputs === ""){
      let para = document.createElement('p')
      para.classList.add('myPara', 'text-center', 'p-3','text-light')
      para.innerHTML = "Please Enter the Task"
      document.querySelector('main .inp').appendChild(para)
      setTimeout(()=>para.remove(), 3000)
     return;
    }

    let listItem = document.createElement('li');
    let textSpan = document.createElement('span');
    textSpan.classList.add('d-flex','align-items-center')
    textSpan.innerHTML = inputs
    
    
    let editButton = document.createElement('button');
    editButton.innerText = 'Edit'
    editButton.classList.add('btn1','editBtn',);
    editButton.onclick = ()=> editTask(listItem,textSpan,editButton,divBtn)

    let deleteButton = document.createElement('button');
    deleteButton.innerText = 'Delete'
    deleteButton.classList.add('btn1','dltBtn',);
    deleteButton.onclick = ()=> listItem.remove();

    let divBtn = document.createElement('div');
    divBtn.classList.add('ms-auto', 'divBtn')
    divBtn.appendChild(editButton)
    divBtn.appendChild(deleteButton)


    listItem.appendChild(textSpan)
    listItem.appendChild(divBtn)
  
    document.querySelector('#task-list').appendChild(listItem)
    document.getElementById('taskInput').value = '';

  }

   function editTask(listItem,textSpan,editButton,divBtn){
      let currentText = textSpan.textContent;
      let inputBox = document.createElement('input')
      inputBox.type = 'text'
      inputBox.classList.add('p-0','w-0','myinput')
      inputBox.value = currentText;

      let saveBtn = document.createElement('button')
      saveBtn.innerText = 'Save'
      saveBtn.classList.add('btn1','text-warning',)
      saveBtn.onclick = ()=>{
        let newText = inputBox.value.trim();
        if (newText === ""){
           alert('Task cannot be empty')
        }
         textSpan.textContent = newText;
         divBtn.replaceChild(editButton, saveBtn);
         listItem.replaceChild(textSpan, inputBox);
      }
      listItem.replaceChild(inputBox,textSpan)
      divBtn.replaceChild(saveBtn,editButton)
    }