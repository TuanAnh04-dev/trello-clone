import instance, { BASE_URL } from "../utils/axios";

const getList = async () => {
  try {
    const response = await instance.get(`${BASE_URL}/list?order=position.asc`);
    if (response.status === 200) {
      const lists = response.data;
      return lists;
    }
  } catch (error) {
    console.log("Error in service: ", error);
    // throw error;
  }
};

const getListById = async (id: string) => {
  try {
    const response = await instance.get(`${BASE_URL}/list/${id}`);
    if (response.status === 200) {
      const lists = response.data;
      return lists;
    }
  } catch (error) {
    console.log("Error in service: ", error);
  }
};

const addList = async (data: any) => {
  const response = await instance.post(`${BASE_URL}/list`, data);
  return response;
};

const editList = async (data: any, id: string) => {
  const response = await instance.patch(`${BASE_URL}/list?id=eq.${id}`, data);
  console.log('drop column: ', response);
  return response.data;
};

export { getList, addList, editList, getListById };
