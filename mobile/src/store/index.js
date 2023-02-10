import { configureStore } from '@reduxjs/toolkit'
import settingReducer from './setting'
import videoReducer from './video'
import songReducer from './song'
import sermonetteReducer from './sermonette'

export default configureStore({
    reducer: {
        setting: settingReducer,
        video: videoReducer,
        song: songReducer,
        sermonette: sermonetteReducer,
    }
})