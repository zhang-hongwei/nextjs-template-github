
'use client'
import React from 'react'
import { createStore, useStore, } from 'zustand'
import { createWithEqualityFn } from 'zustand/traditional';
import { devtools } from 'zustand/middleware';
import { shallow } from 'zustand/shallow';


const GlobalStoreContext: any = React.createContext(null)

export const GlobalStoreProvider = ({ children, initialState }: any) => {
    const [store] = React.useState(() =>
        createWithEqualityFn<any>()(
            devtools((set) => ({
                state: initialState,
                actions: {},
            })),
            shallow,
        )
    )

    return (
        <GlobalStoreContext.Provider value={store}>
            {children}
        </GlobalStoreContext.Provider>
    )
}


export const useGlobalStore = (selector: any) => {
    const store: any = React.useContext(GlobalStoreContext)
    if (!store) {
        throw new Error('Missing BearStoreProvider')
    }
    return useStore(store, selector)
}