import React from 'react';
import { useLoaderData } from 'react-router';

const BlogDetails = () => {
    const blog = useLoaderData();
    // console.log(blog);
    return (
        <div>
            <p>{blog.details}</p>
        </div>
    );
};

export default BlogDetails;