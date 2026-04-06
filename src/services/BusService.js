import axios from "axios";

const baseUrl = 'http://localhost:8082/gestion/buses';

export const findAll = async () => {
    try {
        const response = await axios.get(baseUrl);
        return response.data; 
    } catch (error) {
        console.log("Error en el Service:", error);
        return null;
    }
};