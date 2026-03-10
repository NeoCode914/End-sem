//url : http://localhost:3000/blog/1
import { apiClient } from '@/lib/axios-instance';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';


interface Response {
    // token: string;
    message: string;
    user: {
        id: number;
        email: string;
        name: string;
        createdat: Date;
    };
}


const GetBlog = () => {
    const [data, setData] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    async function handleClick() {
        setIsLoading(true);
        setErrorMessage("");
        useEffect(() => {
            try {
                const response = apiClient.get<Response>("/blogs/");
                // setData(response.data.)
            } catch {
                setErrorMessage("Login failed. Please check your credentials.");
            } finally {
                setIsLoading(false);
            }
        }, []);
    }
    return (
        <div>
        </div>
    )
}

export default GetBlog