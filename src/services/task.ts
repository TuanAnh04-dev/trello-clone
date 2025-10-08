import instance from "axios";
import { BASE_URL } from "../utils/axios";

const getTaskByCardId = async (card_id: any) => {
    try {
        const response = await instance.get(`${BASE_URL}/task?card_id=eq.${card_id}&order=position.asc`);
        if (response.status === 200) {
            const tasks = response.data;


            return tasks;
        }
    } catch (error) {
        console.log("Error in service: ", error);
        // throw error;
    }
};
const editTaskById = async (data: any, id: any) => {
    try {
        const response = await instance.patch(`${BASE_URL}/task?id=eq.${id}`, data);
        if (response.status === 200) {
            return true;
        }
        return false;
    } catch (error) {
        console.log("Error in service: ", error);
    }
}

export { getTaskByCardId, editTaskById }