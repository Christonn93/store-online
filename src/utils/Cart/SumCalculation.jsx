// Importing function
import ApiHook from "../../api/ApiHooks";

/**
 * 
 * @param {*} id Need product id to get calculation working.
 * @returns 
 */
const SumCalculation = ({ id }) => {
 const { data } = ApiHook(`https://v2.api.noroff.dev/online-shop/${id}`);

 const allNum = [];
 const numbers = data.map((e) => e.discountedPrice);

 allNum.push(numbers);
 return allNum.reduce((a, b) => a + b);
};

export default SumCalculation;
