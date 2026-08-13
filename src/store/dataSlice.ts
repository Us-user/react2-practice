import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    dataRedux:[
        {
            id: 1,
            status: true,
            job:'Bot'
        },
        {
            id: 2,
            status: false,
            job:'Bekor'
        },
        {
            id:3,
            status: true,
            job:'Director'
        },
    ]
}

export const dataSlice = createSlice({
    name: 'data',
    initialState,
    reducers: {
        deleteUserR: (state,{payload})=>{
            state.dataRedux = state.dataRedux.filter(el=>el.id!=payload)
        },
        addUserR:(state,{payload})=>{
            state.dataRedux = [payload,...state.dataRedux]
        }
    }
})

export const { deleteUserR, addUserR } = dataSlice.actions

export default dataSlice.reducer