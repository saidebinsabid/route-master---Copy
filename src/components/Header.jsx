import React, { use } from 'react';
import { UserContext } from '../context/UserContext';


const Header = () => {
    const {users} = use(UserContext)
    return (
        <div>
            <h1>Total Users: {users.length}</h1>
        </div>
    );
};

export default Header;