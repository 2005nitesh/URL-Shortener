import React, { useState } from 'react'

function useFetch (cb, options = {}) {
    const [data,setData] = useState(null);
    const [loading, setLoading] = useState(null);
    const [error, setError] = useState(null);

    async function fn (...args){
        setLoading(true);
        setError(false);
        try {
            const response = await cb(options, ...args);
            setData(response);
            setError(null);
        } catch (error) {
            setError(error)
        } finally {
            setLoading(false)
        }
    }

   return {data , loading,error, fn};
}

export default useFetch