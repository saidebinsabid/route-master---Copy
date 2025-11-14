import React, { use } from 'react';
import { UserContext } from '../context/UserContext';

const UserList = () => {
    const {users, loading, removeUser} = use(UserContext);

    if(loading) return <p>Loading......</p>
    return (
        <div>
            

           {
            users.map(u => 
                <div className='flex gap-10'>
                    <span>{u.name}</span>
                    <button onClick={()=> removeUser(u.id)}>Remove</button>
                </div>
            )
           }
        </div>
    );
};

export default UserList;