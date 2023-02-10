import { createSlice } from '@reduxjs/toolkit'

const settingSlice = createSlice({
    name: 'setting',
    initialState: {
        version: 'CPSSC V1.0',
        developer: 'ECCENTRIC BUSINESS INTELLIGENCE',
        about_updated: '',
        about: '',
        terms_updated: '',
        terms: '',
    },
    reducers: {
        saveSetting(state, action) {
            state.version = action.payload.version
            state.developer = action.payload.developer
            state.about_updated = action.payload.about_updated
            state.about = action.payload.about
            state.terms_updated = action.payload.terms_updated
            state.terms = action.payload.terms
        },
    }
})

export const { saveSetting } = settingSlice.actions
export default settingSlice.reducer
