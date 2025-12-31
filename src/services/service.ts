import type { User } from "../types";
import { api } from "./api";

export const FetchUsers = async(): Promise<User[]> =>  {
    const res = await api.get<User[]>("users");
    return res.data;
};