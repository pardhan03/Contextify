import React, { useState } from 'react'
import HomeContext from './HomeContext'

// Provide must be in JSX we have wrape the component arount it.
const HomeContextProvider = ({ children }) => {
    const [data, setData] = useState({
        title: "Home"
    });
    return (
        <HomeContext.Provider value={{ data, setData }}>
            {children}
        </HomeContext.Provider>
    )
}

export default HomeContextProvider