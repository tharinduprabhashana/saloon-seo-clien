import z, { email } from "zod";



const userAuthenticationRequestSchema = z.object(
    {
        email : z.email({
            error : "Inavalid email address"
        }),
        

        Password : z.string(
            {
                error : "Invalid Password"
            }
        ). 
        min(1,{
            error : "Password must be at least 8 charate long"
        }) 
        
        
        
     

    }
)

export default userAuthenticationRequestSchema