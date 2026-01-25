import type { User as UserType } from "../types/user";

function User({id, name}: UserType) {
    return (
        <>
        <div>
            Id: {id} Name: {name}
        </div>
        </>
    )
}

export default User;