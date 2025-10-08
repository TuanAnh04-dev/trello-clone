import instance, { BASE_URL } from "../utils/axios";


const getListBoard = async () => {
  try {
    const response = await instance.get(`${BASE_URL}/board`);
    if (response.status === 200) {
      const boards = response.data;
      return boards;
    }
  } catch (error) {
    console.log("Error in service: ", error);
    // throw error;
  }
};

const getBoardById = async (id: string) => {
  try {
    const response = await instance.get(`${BASE_URL}/board/${id}`);
    if (response.status === 200) {
      const boards = response.data;
      return boards;
    }
  } catch (error) {
    console.log("Error in service: ", error);
    // throw error;
  }
};

const addListBoard = async (data: any) => {
  const response = await instance.post(`${BASE_URL}/board`, data);
  return response;
};

const editListBoard = async (data: any) => {
  const response = await instance.put(`${BASE_URL}/board`, data);
  return response;
};

const getMemberOfBoard = async (id: string) => {
  const response = await instance.get(`${BASE_URL}/board_membership?board_id=eq.${id}&select=user_id::text`);
  return response;
}

export { getListBoard, addListBoard, editListBoard, getBoardById, getMemberOfBoard };
