import type { User as UserType } from "../types/user";
import User from "./User";
function UserList() {
    const userList: UserType[] = [
        {id: 0, name: "Bilal"},
        {id: 1, name: "Umer"},
        {id: 2, name: "Sufyan"},
    ]
    return (
    <div>
        <h2>User Listing</h2>
        <ul>
            {userList.map((user: UserType) => (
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