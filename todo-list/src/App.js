import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  let[todolist, setTodoList]=useState([])
  
  let saveToDoList=(event)=>{
    let todoname=event.target.todoname.value;
    if(!todolist.includes(todoname)){
      let finalTodoList=[...todolist, todoname]
      setTodoList(finalTodoList)
    }else{
      alert("task already exists....")
    }
    event.preventDefault();
  }
  let list=todolist.map((value,index)=>{
    return(
      <ToDoListItems value={value} key={index} indexNumber={index} 
      todolist={todolist} setTodoList={setTodoList}
      />
    )
  })
  return (
    <div className="App">
      <h1>ToDo List</h1>
      <form onSubmit={saveToDoList}>
        <input type='text' name='todoname' />
        <button>Save</button>
      </form>
      <div className='outerDiv'>
        <ul>
         {list}
        </ul>
      </div>
    </div>
  );
}

export default App;

function ToDoListItems({value, indexNumber, todolist, setTodoList}){
  let [status, setStatus]=useState(false)

  let deleteRow=()=>{
    let finalData=todolist.filter((v,i)=>i!=indexNumber)
    setTodoList(finalData)
  }
  let checkStatus=()=>{
    setStatus(!status)
  }
  return(
    <li className={(status) ? 'completeToDo' : ''} onClick={checkStatus}> {indexNumber+1} {value} <span onClick={deleteRow}>&times;</span></li>
  )
}