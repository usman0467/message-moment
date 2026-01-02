import react, { createContext, useContext, useState } from 'react'

const CookieContext = createContext()

export const useCookieContext = () => {
    return useContext(CookieContext);
};

export const CookieProvider = ({ children }) => {
    const [cookiePreferences, setCookiePreferences] = useState({});

    const updateCookiePreferences = (newPreferences) => {
        setCookiePreferences(newPreferences);
    };

    return (
        <CookieContext.Provider value={{ cookiePreferences, updateCookiePreferences }}>
            {children}
        </CookieContext.Provider>
    );
};