import {configueStore} from '@reduxjs/toolkit'
import {counterReducer} from '../slice/CounterSlice.js'

export const store = configureStore({
    reducer :{
        counter : counterReducer
        
    }

})
