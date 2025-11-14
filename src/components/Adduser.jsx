import React, { use, useState } from 'react';
import { UserContext } from '../context/UserContext';

const Adduser = () => {
    const {addUser} = use(UserContext)
const [name, setName] = useState("");

    const handleAdd = ()=>{
        if(!name.trim()) return;
        addUser(name);
        setName("");
    }
    return (
        <div>
            <input type="text" 
            className='px-3 py-1 border border-green-700'
            value={name}
        onChange={(e) => setName(e.target.value)}
            />
            <button onClick={handleAdd}>Add User</button>
        </div>
    );
};

export default Adduser;