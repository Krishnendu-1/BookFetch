import express,{Request,Response} from 'express'
import add from './add';
const app=express();
console.log(add(2,3));
app.get('/',(req:Request,res:Response)=>{
    res.send('working server');
})


app.listen(3000,()=>{
    console.log(`server running on port http://localhost:3000`);
})