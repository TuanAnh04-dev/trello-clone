import axios from "axios"
import { toast } from "react-toastify";

const loginFunc = async (data: any) => {
    try {
        const response = await axios.post(`http://localhost:3000/api/access-tokens`, data);
        return response.data;
    } catch (error) {
        toast.error('Đăng nhập thất bại');
    }
}
export default loginFunc;