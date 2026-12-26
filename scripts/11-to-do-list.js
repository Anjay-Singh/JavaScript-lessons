const todoList=[{
  name:'make dinner',
  dueDate:'2026-12-26'
},{
   name:'clean',
  dueDate:'2026-12-26'  
}];
function rendder(){
let todoListHTML = '';
for(let i =0; i< todoList.length;i++){
  const todoObject = todoList[i];
  //const name = todoObject.name;
  //const dueDate = todoObject.dueDate;
  const {name , dueDate} = todoObject;
  const html = `
  <div>${name}</div>
  <div> ${dueDate}</div>
  <button onClick="
  todoList.splice(${i}, 1);
  rendder();
  " 
  class="js-delete">Delete</button>
  `;
  todoListHTML += html;
}
document.querySelector('.js-list')
.innerHTML= todoListHTML;
}

function anjay(){
  const inputElement = document.querySelector('.js-name');
  const name = inputElement.value;
  const dateInput = document.querySelector('.js-date');
  const dueDate = dateInput.value;
  todoList.push({
       name,
     dueDate
    });
  console.log(todoList);
  inputElement.value = '';
// dateInput.value = '';

   
  rendder();
}