import { createSlice } from '@reduxjs/toolkit'

const sermonetteSlice = createSlice({
    name: 'sermonette',
    initialState: [],
    reducers: {
        progress(state, action) {
            const sermonette = action.payload
            const v = state.find(el => el.id == sermonette.id)
            if (v) v.progress = sermonette.progress
            else state.push(sermonette)
        }
    }
})

export const { progress } = sermonetteSlice.actions
export default sermonetteSlice.reducer