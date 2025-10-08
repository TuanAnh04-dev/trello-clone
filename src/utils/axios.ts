
// const BASE_PARAMS = (
//   sort: string,
//   filter: string,
//   number: number,
//   size: number
// ) => {
//   return `?sort[id]=${sort}&filter[id]=${filter}&page[number]=${number}&page[size]=${size}`;
// };
// const HEADERS = () => {
//   const token = JSON.parse(localStorage.getItem("auth-storage") || "{}");
//   return {
//     Authorization: `Bearer ${token.state.token}`,
//     "Content-Type": "application/json",
//     Accept: "application/json",
//   };
// };
import axios from "axios";

// ✅ Hàm parse JSON an toàn cho BigInt
function safeJsonParse(data: string) {
  // try {
  //   return JSON.parse(data, (key, value) => {
  //     // Nếu là số vượt giới hạn an toàn của JS
  //     console.log("Axios1: ", data.toString());

  //     if (typeof value === "number" && !Number.isSafeInteger(value)) {
  //       console.log("Axios2: ", value.toString());

  //       return value.toString(); // ép về string để không mất chính xác
  //     }
  //     return value;
  //   });
  // } catch {
  //   return data;
  // }
  try {
    // Regex: tìm các số >= 16 chữ số và chuyển chúng thành chuỗi
    // (vì JS chỉ đảm bảo chính xác đến 15 chữ số)
    const fixed = data.replace(/:\s*(-?\d{16,})/g, ': "$1"');
    return JSON.parse(fixed);
  } catch {
    return data;
  }
}
const instance = axios.create({

  transformResponse: [
    function (data) {
      if (!data) return data;
      return safeJsonParse(data);
    },
  ],
});


export default instance;

export const BASE_URL = "http://localhost:3009";

// export { BASE_URL, HEADERS };
