import React from 'react';
import { NavLink } from 'react-router';

const BlogCard = ({blog}) => {
    // console.log(blog);
    return (
            <NavLink to={`/blog/${blog.id}`}>
                <div>
            <img src={blog.image} alt=""  className='w-32'/>
            <h1>{blog.title}</h1>
        </div>
            </NavLink>
   
    );
};

export default BlogCard;