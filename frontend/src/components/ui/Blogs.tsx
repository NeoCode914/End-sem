import React from 'react'

type blog = {
    title: string;
    content: string;
}

const Blogs = (props: blog) => {
    return (
        <div>
            <div>
                {props.title}
            </div>
            <div>
                {props.content}
            </div>
        </div>
    )
}

export default Blogs