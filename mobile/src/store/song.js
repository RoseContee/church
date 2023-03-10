import { createSlice } from '@reduxjs/toolkit'

const songSlice = createSlice({
    name: 'song',
    initialState: [],
    reducers: {
        download(state, action) {
            const song = action.payload,
                s = state.find(el => el.id === song.id)
            if (s) {s.taskId = song.taskId, s.downloading = true, s.progress = 0}
            else state.push({id: song.id, taskId: song.taskId, downloading: true, progress: 0})
        },
        progress(state, action) {
            const song = action.payload
            const s = state.find(el => el.id == song.id && el.taskId == song.taskId)
            if (s && s.downloading) s.progress = song.progress
        },
        complete(state, action) {
            const song = action.payload,
                s = state.find(el => el.id == song.id)
            if (s) {s.downloading = true, s.progress = 100, s.path = song.path}
            else state.push({id: song.id, downloading: true, progress: 100, path: song.path})
        },
        cancel(state, action) {
            const song = action.payload,
                s = state.find(el => el.id === song.id)
            if (s) {
                s.taskId = null
                s.downloading = false
                s.progress = 0
            }
        }
    }
})

export const { download, progress, complete, cancel } = songSlice.actions
export default songSlice.reducer