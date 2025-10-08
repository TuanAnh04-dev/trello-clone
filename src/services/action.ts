import axios from "axios";
import instance, { BASE_URL } from "../utils/axios";

const getByCardId = async (id: string) => {
    const response = await instance.get(`${BASE_URL}/action?card_id=eq.${id}`);
    return response.data;
}
export default getByCardId;