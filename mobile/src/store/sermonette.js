import { createSlice } from '@reduxjs/toolkit'

const sermonetteSlice = createSlice({
    name: 'sermonette',
    initialState: [],
    reducers: {
        download(state, action) {
            const sermonette = action.payload,
                v = state.find(el => el.id === sermonette.id)
            if (v) {v.taskId = sermonette.taskId, v.downloading = true, v.progress = 0}
            else state.push({id: sermonette.id, taskId: sermonette.taskId, downloading: true, progress: 0})
        },
        progress(state, action) {
            const sermonette = action.payload,
                v = state.find(el => el.id === sermonette.id && el.taskId == sermonette.taskId)
            if (v && v.downloading) v.progress = sermonette.progress
        },
        complete(state, action) {
            const sermonette = action.payload,
                v = state.find(el => el.id === sermonette.id)
            if (v) {v.downloading = true, v.progress = 100, v.path = sermonette.path}
            else state.push({id: sermonette.id, downloading: true, progress: 100, path: sermonette.path})
        },
        cancel(state, action) {
            const sermonette = action.payload,
                v = state.find(el => el.id === sermonette.id)
            if (v) {
                v.taskId = null
                v.downloading = false
                v.progress = 0
            }
        }
    }
})

export const { download, progress, complete, cancel } = sermonetteSlice.actions
export default sermonetteSlice.reducer