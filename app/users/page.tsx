'use client'

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react"

interface User{
    _id: string,
    name: string,
    email: string,
    age: number
}

export default function UsersPage(){
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const router = useRouter();

    //fetch users
    useEffect(() => {
        const fetchUsers = async () => {
            try{
                const res = await fetch("/api/users")

                if(!res.ok){
                    throw new Error("Failed to fetch users")
                }

                const data = await res.json();
                setUsers(data);
            }catch(err: any){
                setError(err.message)
            }finally{
                setLoading(false)
            }
        }
        fetchUsers();
    }, [])

    // Delete User
    const handleDelete = async (id:string) => {
        try{
            const res = await fetch(`/api/users/${id}`, {
                method: "DELETE"
            });

            if(!res.ok){
                throw new Error("Delete Failed")
            }


            // Remove user from UI
            setUsers(users.filter((user) => user._id !== id));

            if(res.ok){
                alert("Delete Successfull")
            }
        }catch(err: any){
            alert(err.message)
        }
    };

    if(loading) return <p>Loading...</p>;
    if(error) return <p>Error: {error}</p>;

    return (
        <div>
            <button className="border p-2 m-2 rounded bg-blue-500 hover:bg-blue-700"
                    onClick={() => router.back()}>HomePage</button>

            {users.length === 0 ? (
                <p>No users found</p>
            ) : (
                users.map((user) => (
                    <div key={user._id}>
                        <p>
                            {user.name} - {user.email}
                        </p>
                        <button className="bg-red-500 border p-2 rounded hover:bg-red-700" onClick={() => handleDelete(user._id)}>Delete</button>
                    </div>
                ))
            )}
        </div>
    )
}