import instance, { BASE_URL } from "../utils/axios";
const getUserByListId = async (list_id: any[]) => {

    const response = await instance.get(`${BASE_URL}/user_account?id=in.(${list_id})&select=id, name, avatar`);
    return response.data;
}

const getUserByEmail = async (email: string) => {
    const response = await instance.get(`${BASE_URL}/user_account?email=eq.${email}&select=id, name, avatar, phone`);
    return response.data;
}
export { getUserByListId, getUserByEmail };