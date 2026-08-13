import { useDispatch, useSelector } from "react-redux"
import { useZustand } from "./store/zustand";
import { deleteUserR } from "./store/dataSlice";
import { useState } from "react";
import AddDialog from "./components/AddDialog";


const App = () => {
  const { dataZ, deleteUserZ } = useZustand()
  const { dataRedux } = useSelector(state => state.dataSlice)
  const dispatch = useDispatch()

  const [open, setOpen] = useState(false)



  let mainData = dataZ.map(el => {
    let elR = dataRedux.find((e) => e.id == el.id)
    return {
      ...el,
      ...elR
    }
  })

  console.log(mainData);

  return (
    <>
      <button onClick={()=>setOpen(true)}>Add User</button>
      <div style={{ display: 'flex', gap: '30px' }}>
        {mainData.map((el) => {
          return <div key={el.id} style={{ border: '1px solid gainsboro', borderRadius: '20px', padding: '24px' }}>
            <img src={el.image} alt="" style={{ borderRadius: '50%', width: '120px' }} />
            <h2>{el.name}</h2>
            <p>{el.job}</p>
            <p>{el.status ? 'Active' : "Inactive"}</p>
            <button onClick={() => (dispatch(deleteUserR(el.id)), deleteUserZ(el.id))}>Delete</button>
            <button onClick={()=>setUser(el)}>Edit</button>
          </div>
        })}

        <AddDialog open={open} setOpen={setOpen} />


      </div>
    </>

  )
}

export default App

