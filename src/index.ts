import dotenv from 'dotenv'
dotenv.config()

import mongoose from 'mongoose'
mongoose.connect(process.env.DB_URL as string)

import express from 'express'
const app = express()


import VideoRouter from './video.routes'
import { Request,Response } from 'express'


import bodyparser from 'body-parser'
app.use(express.json())
app.use(express.urlencoded({
    extended:false
}))

app.get('/',(req:Request,res:Response)=>{
   res.json("hello")
})

const port = process.env.PORT || 4001

app.listen(port,()=>{
    console.log('app is listening on port',port)
})

app.use('/video',VideoRouter)
