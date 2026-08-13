import { create } from 'zustand'

export const useZustand = create((set) => ({
  dataZ:[
    {
        id:1,
        name:'Muhammad',
        image:'https://www.w3schools.com/howto/img_avatar.png',
    },
    {
        id:2,
        name:'Jurabek',
        image:'https://www.w3schools.com/howto/img_avatar.png',
    },
    {
        id:3,
        name:'Abdullo',
        image:'https://www.w3schools.com/howto/img_avatar.png',
    }
  ],
  deleteUserZ: (id)=>set((state)=>({dataZ:state.dataZ.filter(el=>el.id!=id)})),
  addUserZ: (user)=>set((state)=>({dataZ:[user,...state.dataZ]})) 
}))