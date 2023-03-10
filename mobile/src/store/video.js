import { createSlice } from '@reduxjs/toolkit'

const videoSlice = createSlice({
    name: 'video',
    initialState: [],
    reducers: {
        download(state, action) {
            const video = action.payload,
                v = state.find(el => el.id === video.id)
            if (v) {v.taskId = video.taskId, v.downloading = true, v.progress = 0}
            else state.push({id: video.id, taskId: video.taskId, downloading: true, progress: 0})
        },
        progress(state, action) {
            const video = action.payload,
                v = state.find(el => el.id == video.id && el.taskId == video.taskId)
            if (v && v.downloading && v.progress != video.progress) {
                v.progress = video.progress
            }
        },
        complete(state, action) {
            const video = action.payload,
                v = state.find(el => el.id == video.id)
            if (v) {v.downloading = true, v.progress = 100, v.path = video.path}
            else state.push({id: video.id, downloading: true, progress: 100, path: video.path})
        },
        cancel(state, action) {
            const video = action.payload,
                v = state.find(el => el.id === video.id)
            if (v) {
                v.taskId = null
                v.downloading = false
                v.progress = 0
            }
        }
    }
})

export const { download, progress, complete, cancel } = videoSlice.actions
export default videoSlice.reducer