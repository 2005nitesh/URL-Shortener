import { createContext, useContext, useEffect } from "react";
import useFetch from "./hooks/use-fetch";
import { getCurrentUser } from "./db/authApi";

const UrlContext = createContext();

function UrlProvider( { children} ){
    const {data: user,loading, fn:fetchUser} = useFetch(getCurrentUser);

    const isAuthenticated = user?.role === "authenticated";

    useEffect(() => {
      fetchUser();
    }, [])

    return <UrlContext.Provider value={{user, fetchUser, loading, isAuthenticated}} >
        {children}
    </UrlContext.Provider>
}

export function UrlState() {
    return useContext(UrlContext);
}

export default UrlProvider