import z, { email } from "zod";



const userRegistrationRequestSchema = z.object(
    {
        email : z.email({
            error : "Inavalid email address"
        }),
        firstName : z.string(
            {error : "invalid first name"}
        ).
        min(1, {
            error : "first name must be at least 1 character long"
        }).max(25 , { 
            error : "first name must be at most 25 character long"}),
        
        lastName : z.string(
            {error : "invalid last name"}
        ).
        min(1, {
            error : "last name must be at least 1 character long"
        }).max(25 , {
            error : "last name must be at most 25 character long"}),

        Password : z.string(
            {
                error : "Invalid Password"
            }
        ). 
        min(8,{
            error : "Password must be at least 8 charate long"
        }) . max(25 ,{
            error : "Password must be at most 12 character long" 

        })
        
        
        
     

    }
)

export default userRegistrationRequestSchema