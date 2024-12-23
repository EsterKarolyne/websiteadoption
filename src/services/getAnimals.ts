import axios from 'axios';

const API_URL = 'https://db-animal-7374f-default-rtdb.firebaseio.com/';

export const getAnimals = async () => {
  try {
    const response = await axios.get(`${API_URL}/animals.json`);
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching animals data:', error);
    throw error;
  }
};