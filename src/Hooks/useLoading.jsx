import React, { useState } from 'react'

function useLoading() {
    const [loading, setLoading] = useState()

    const startLoading = () => setLoading(true)
    const stopLoading = () => setLoading(false)

    return { loading, startLoading, stopLoading }
}

export default useLoading