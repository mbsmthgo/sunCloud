import { createSlice } from '@reduxjs/toolkit'

export type UserState = {
    status: 'authorized' | 'unauthorized'
}

const initialState: UserState = {
    status: 'authorized'
}

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {}
})