import React from 'react'
import { useDispatch } from 'react-redux'
import { addUserR } from '../store/dataSlice'
import { useZustand } from '../store/zustand'

const AddDialog = ({open,setOpen}) => {
    let dispatch=useDispatch()
    let {addUserZ}=useZustand()
    function addUser(e){
        e.preventDefault()
        let id=Date.now()
        dispatch(addUserR({
            id: id,
            status: e.target.status.value,
            job: e.target.job.value
        }))
        addUserZ({
            id:id,
            name: e.target.name.value,
            age: e.target.age.value,
            image: e.target.image.value
        })
        setOpen(false)
        e.target.reset()
    }
  return (
    <dialog open={open} onClose={()=>setOpen(false)}>
        <form onSubmit={(e)=>addUser(e)}>
            <input type="text" name='image' placeholder='image'/>
            <input type="text" name='name' placeholder='name'/>
            <input type="text" name='age' placeholder='age'/>
            <input type="text" name='job' placeholder='job'/>
            <select name='status'>
                <option value="true">Active</option>
                <option value="false">Inactive</option>
            </select>
            <button type='submit'>Add User</button>
            <button type='button' onClick={()=>setOpen(false)}>Cansel</button>
        </form>
    </dialog>
  )
}

export default AddDialog