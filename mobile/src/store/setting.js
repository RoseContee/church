import { createSlice } from '@reduxjs/toolkit'

const settingSlice = createSlice({
    name: 'setting',
    initialState: {
        version: 'CPSSC V1.0',
        developer: 'ECCENTRIC BUSINESS INTELLIGENCE',
        about_updated: '',
        about: '',
        contact_us: '',
        support: '',
        terms_updated: '',
        terms: '',
        privacy_updated: '',
        privacy: '',
        font_size: null
    },
    reducers: {
        saveSetting(state, action) {
            for (const setting in action.payload) {
                state[setting] = action.payload[setting]
            }
        },
    }
})

export const { saveSetting } = settingSlice.actions
export default settingSlice.reducer
