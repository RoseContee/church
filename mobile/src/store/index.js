import { configureStore } from '@reduxjs/toolkit'
import settingReducer from './setting'
import songReducer from './song'
import videoReducer from './video'
import sermonetteReducer from './sermonette'

export default configureStore({
    reducer: {
        setting: settingReducer,
        song: songReducer,
        video: videoReducer,
        sermonette: sermonetteReducer,
    }
})