import { useEffect, useState } from "react";
import { getUsers } from "../api/user";
import type { User as UserType } from "../types/user";
import User from "./User";
function UserList() {
    const [users, setUsers] = useState<UserType[]>([])
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
  
    useEffect(() => {
        getUsers()
        .then(setUsers)
        .catch((error:any) => setError(error.message))
        .finally(() => setLoading(false))
    }, [])
    
    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;
    
    return (
    <div>
        <h2>User Listing</h2>
        <ul>
            {users.map((user: UserType) => (
            <li key={user.id}>
                <User id={user.id} name={user.name}/>
            </li>
            
            )
        )
        }
        </ul>
        
    </div>
        );
}

export default UserList;