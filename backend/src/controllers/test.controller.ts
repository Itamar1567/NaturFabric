import { Response, Request } from "express";

export const test = async (req: Request, res: Response) => {

    try{
      return res.status(201).json({Message: "Test Succesfull"});
    }catch(err){
        return res.status(401).json({Message: err})
    }
    


}