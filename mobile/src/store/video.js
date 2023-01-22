import { createSlice } from '@reduxjs/toolkit'

const videoSlice = createSlice({
    name: 'video',
    initialState: [],
    reducers: {
        progress(state, action) {
            const video = action.payload
            const v = state.find(el => el.id == video.id)
            if (v) v.progress = video.progress
            else state.push(video)
        }
    }
})

export const { progress } = videoSlice.actions
export default videoSlice.reducer