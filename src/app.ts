import express,{Request,Response} from 'express'
import { configDotenv } from 'dotenv';
import hpp from 'hpp';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser'
import { healthCheck } from './routes/healthCheck.route';

configDotenv();
const PORT=process.env.PORT || 6000;
const app=express();

const limiter=rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
	limit: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes).
	standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
	// store: ... , // Redis, Memcached, etc. See below.
    message:"too many requests, try again after some time"
})


app.use(hpp());
app.use(helmet());
app.use(cors(
    {
        origin:'*',
    }
));
app.use(cookieParser());
app.use('/api',limiter);


app.use(express.json(
    {limit:'15kb'}
))
app.use(express.urlencoded({
    limit: '15kb',
    extended: true
}))

app.get('/',(req:Request,res:Response)=>{
    res.send('working server');
});

import userRouter from './routes/user.route';
import bookRouter from './routes/book.route';

app.use('/api/healthCheck', healthCheck);
app.use('/api/User', userRouter);
app.use('/api/Books', bookRouter);

app.listen(PORT,()=>{
    console.log(`server running on port http://localhost:${PORT}`);
})