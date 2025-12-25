import { useState } from 'react'
import './App.css'

function App() {
  const [toDoItem, setToDoItem] = useState([])

  let todoadd=(e)=>{
    e.preventDefault();
    let newItem=e.target.todovalue.value;
    if(!toDoItem.includes(newItem)){
      let allItems=[...toDoItem,newItem]
      setToDoItem(allItems)
    }
    else{
      alert("Item Alreay Exsist..")
    }
    e.target.todovalue.value='';
    console.log(toDoItem)
  }

  let Items=toDoItem.map((v,i)=>{
    return(
          <List key={i} itemValue={v} indexValue={i} setToDoItem={setToDoItem} toDoItem={toDoItem}/>
    )
  })

  return (
    <>
    <div className="todolistApp">
      <h1>ToDo List</h1>
      <div className="todolist">
        <form className='frm' onSubmit={todoadd}>
          <input type="text" name='todovalue'/>
          <button>Add</button>
        </form>
        <div className="listdiv">
          <ul className="list">
            {Items}
          </ul>
        </div>
      </div>
    </div>
    </>
  )
}

export default App

function List({itemValue,indexValue,toDoItem,setToDoItem}){

  let dlt=()=>{
    alert("Do you want to Delete the Task")
    let filteredItems=toDoItem.filter((value,index)=>index!=indexValue)
    setToDoItem(filteredItems)
  }

  const [done,setDone]=useState('')
  let cmplt=()=>{
    let taskcmpt="liscmplt"
    setDone(taskcmpt)
  }

  const [notDone,setNotDone]=useState('')
  let nocmplt=()=>{
    let tasknotcmpt="lisnotcmplt"
    setNotDone(tasknotcmpt)
  }
  return(
    <>
    <li className={`licls ${done? done:""} ${notDone? notDone:""}`}>
      <div className='itm'>{indexValue+1}. {itemValue}</div>
      <div className='smblcls'>
        <div className="smbl">
          <span className='yes' onClick={()=>cmplt()}>&#10004;</span>
          <span className='no' onClick={()=>nocmplt()}>&#10006;</span>
          <span className='dltcls' onClick={()=>dlt()}>Delete</span>
        </div>
      </div>
    </li>
    </>
  )
}