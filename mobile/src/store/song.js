import { createSlice } from '@reduxjs/toolkit'

const songSlice = createSlice({
    name: 'song',
    initialState: [],
    reducers: {
        progress(state, action) {
            const song = action.payload
            const v = state.find(el => el.id == song.id)
            if (v) v.progress = song.progress
            else state.push(song)
        }
    }
})

export const { progress } = songSlice.actions
export default songSlice.reducer