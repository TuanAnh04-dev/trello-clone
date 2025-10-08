
import { BASE_URL } from "../utils/axios";
import instance from "../utils/axios";

const getCard = async () => {
  try {
    const response = await instance.get(`${BASE_URL}/card?order=position.asc`);
    if (response.status === 200) {
      const cards = response.data;
      console.log("Card in service: ", response.data[0].id);
      return cards;
    }
  } catch (error) {
    console.log("Error in service: ", error);
    // throw error;
  }
};

const getCardById = async (id: string) => {
  try {
    const response = await instance.get(`${BASE_URL}/card/${id}`);
    if (response.status === 200) {
      const cards = response.data;
      return cards;
    }
  } catch (error) {
    console.log("Error in service: ", error);
    // throw error;
  }
};

const addCard = async (data: any) => {
  const response = await instance.post(`${BASE_URL}/card`, data);
  return response.status;
};

const editCard = async (data: any, id: string) => {
  const response = await instance.patch(`${BASE_URL}/card?id=eq.${id}`, data);
  return response;
};

export { getCard, addCard, editCard, getCardById };
