import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()


async function main() {
    // Create a new user
    // const result = await prisma.user.create({
    //     data: {
    //         name: "Mukter Hossain",
    //         email: "mukter@gmail.com",
    //         profilePhoto: "https://example.com/photo.jpg"
    //     }
    // })
    // console.log(result)

    // Fetch all users
    const userAllData = await prisma.user.findMany()
    console.log(userAllData)

    // Fetch some specific user
    // const userData = await prisma.user.findMany({
    //     where: {
    //         id: 2
    //     }
    // })
    // console.log(userData)

    // find unique user
    // const findUserById = await prisma.user.findUnique({
    //     where: {
    //         id: 2
    //     }
    // })
    // console.log(findUserById)

    // find unique user or throw error if not found
    // const findFalseData = await prisma.user.findUniqueOrThrow({
    //     where: {
    //         id: 3
    //     }
    // })
    // console.log(findFalseData)


    // update user data
    // const updateOne = await prisma.user.update({
    //     where:{
    //         id:1
    //     },
    //     data:{
    //         name:"Abedul Islam",
    //         email:"abedulisalm@gmail.com"
    //     }
    // })
    // console.log(updateOne)


    // update multiple user data
    // const updateMultiple = await prisma.user.updateMany({
    //     where:{
    //         profilePhoto:null
    //     },
    //     data:{
    //         profilePhoto:"https://example.com/default-photo.jpg"
    //     }
    // })
    // const updateMultiple = await prisma.user.updateManyAndReturn({
    //     where:{
    //         // profilePhoto:null
    //         id: {
    //             gt: 2
    //         }
    //     },
    //     data:{
    //         profilePhoto:"https://example.com/default-photo.jpg"
    //     }
    // })
    // console.log(updateMultiple)

    // delete one user
    // const deleteUser = await prisma.user.delete({
    //     where: {
    //         id:3
    //     }
    // })
    // console.log(deleteUser)

    // delete multiple user
    const deleteMultipleUser = await prisma.user.deleteMany({
        where: {
            id:{
                lt:2
            }
        }
    })
    console.log(deleteMultipleUser)
}

main()

