import instance, { BASE_URL } from "../utils/axios";

const getListProject = async () => {
  try {
    const response = await instance.get(`${BASE_URL}/project`);
    if (response.status === 200) {
      const projects = response.data;
      return projects;
    }
  } catch (error) {
    console.log("Error in service: ", error);
    // throw error;
  }
};

const getProjectById = async (id: string) => {
  try {
    const response = await instance.get(`${BASE_URL}/project/${id} `);
    if (response.status === 200) {
      const project = response.data;
      return project;
    }
  } catch (error) {
    console.log("Error in service: ", error);
    // throw error;
  }
};

export { getListProject, getProjectById };
