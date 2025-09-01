import { Request,Response } from "express";
import prisma from "../DB/prisma.config";

export const createBook=async(req:Request,res:Response)=>{
    const {title,author,description,Year, boughtId}=req.body;

    const book=await prisma.book.create(
        {
            data:{
                title:title,
                author:author,
                description:description,
                Year:Year,
                boughtId:boughtId
            }
        }
    )
    res.status(201).json(
        {message:"Book created successfully",
        ...book}
    )
}

export const findBook=async(req:Request,res:Response)=>{
    const bookId=req.params.id;
    const searchBook=await prisma.book.findFirst({
        where:{
            id:Number(bookId)
        }
    })

    return res.status(201).json(
        {message:"Book found successfully",
            ...searchBook,

        }
    )}
export const getAllBooks=async(req:Request,res:Response)=>{
    const getAllBooks=await prisma.book.findMany({})

    res.status(201).json(
        {message:"All books found successfully",
        ...getAllBooks}
    )
}
export const DeleteBook=async(req:Request,res:Response)=>{
    const {id}=req.params;
    const DelBook=await prisma.book.delete({
        where:{
            id:Number(id)
        }
    })

    res.status(201).json(
        {message:"Book deleted successfully",
        ...DelBook}
    )
}
export const UpdateBook=async(req:Request,res:Response)=>{
    const {id,description}=req.body;
    const updateBook=await prisma.book.update(
        {
            where:{
                id:Number(id)
            },
            data:{
                description:description
            }
        }
    )

    res.status(201).json(
        {message:"Book updated successfully",
        ...updateBook}
    )
}


