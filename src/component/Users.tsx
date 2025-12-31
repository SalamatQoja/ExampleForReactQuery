import { useQuery } from "@tanstack/react-query";
import type { User } from "../types";
import { FetchUsers } from "../services/service";


export function Users() {
    const {data, isLoading, isError, error} = useQuery<User[]>({
        queryKey: ['users'],
        queryFn: FetchUsers,
    });

    if(isLoading) return <h2>loading...</h2>
    if(isError) return <h2>{(error as Error).message}</h2>

    return (
        <ul>
            {data?.map((u: any) => (
                <li>{u.name}</li>
            ))}

        </ul>
    )
};