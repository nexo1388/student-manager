import * as yup from 'yup'; 
const loginSchema=yup.object({email:yup.string().email('email is neccery').required(),password:yup.string().min(8)})
export default loginSchema;