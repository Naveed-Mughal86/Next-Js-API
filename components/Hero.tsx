'use client'

import { useRouter } from "next/navigation"; 

export default function Hero(){

   
    const router = useRouter();

    const handleGetUsers = () => {
        return router.push('/users')
    }

    return <>
            <button className=" m-5 p-2 hover:bg-blue-800 border bg-blue-500 rounded" onClick={() => handleGetUsers()}>Users</button>
    </>
}