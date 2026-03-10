//url : http://localhost:3000/

import React, { useEffect, useState } from 'react'
import GetBlog from './GetBlog'
import CreateBlog from './CreateBlog';

const Home = () => {
    const [bool, setBool] = useState(false);
    function Createblog() {
        if (bool === false) {
            setBool(true);
        }
        if (bool === true) {
            setBool(false);
        }
    }
    return (
        <div className='parent'>
            <div className='flex items-center justify-between bg-blue-400 px-10 h-10'>
                <div>Blogs</div>
                <button onClick={Createblog} className='cursor-pointer  bg-gray-500'>Create blog</button>
            </div>
            <div className='flex h-svh'>
                <div className='flex-1/4 '>
                </div>
                <div className='flex-1/2'>
                    <GetBlog />
                    {bool ? <CreateBlog /> : null}
                </div>
                <div className='flex-1/4 '>
                </div>
            </div>
        </div>
    )
}

export default Home