// url : http://localhost:3000/Create
import { apiClient } from '@/lib/axios-instance';
import React, { useState } from 'react'

interface BlogResponse {

}

const CreateBlog = () => {
    const [cancle, setCancle] = useState(true);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    function Cancle() {
        setCancle(false)
    }
    async function Submit(e: React.ChangeEvent) {
        e.preventDefault();
        const token = localStorage.getItem("token");

        // try {
        //     const response = await apiClient.post<LoginResponse>("/auth/login", {
        //         Headers : {
        //             token
        //         }
        //     });
        // } catch {
        //     setErrorMessage("Login failed. Please check your credentials.");
        // } finally {
        //     setIsLoading(false);
        // }
    }
    return (
        <div>

            {cancle ? < div className='border-2 h-120 bg-gray-500 mt-40' >
                <div>
                    <input onChange={(e) => {
                        setTitle(e.target.value)
                    }} value={title} className='border bg-white mx-10 mt-5 px-10 w-200' type="text" placeholder='Title' />
                </div>
                <div>
                    <textarea onChange={(e) => {
                        setDescription(e.target.value)
                    }} value={description} className='border bg-white mx-10 px-10 w-200 h-90 mt-3' placeholder='Content' name="" id=""></textarea>
                </div>
                <div className='flex justify-between px-10'>
                    <button className='bg-white border cursor-pointer'
                    >SUBMIT</button>
                    <button onClick={Cancle}
                        className='bg-white border cursor-pointer'


                    >CANCLE</button>
                </div>
            </div > : null}
        </div>

    )
}

export default CreateBlog