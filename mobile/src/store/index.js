import { configureStore } from '@reduxjs/toolkit'
import videoReducer from './video'
import songReducer from './song'
import sermonetteReducer from './sermonette'

export default configureStore({
    reducer: {
        video: videoReducer,
        song: songReducer,
        sermonette: sermonetteReducer,
    }
})