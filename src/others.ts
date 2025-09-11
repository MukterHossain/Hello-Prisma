import { PrismaClient } from "@prisma/client";


const prisma = new PrismaClient()


async function others() {
        // Insert multiple users
        const insertUsers = await prisma.user.createMany({
            data: [
                {
                    name: "Mir",
                    email: "mir@ph.com"
                },
                {
                    name: "Tanmoy",
                    email: "tanmoy@ph.com"
                },
                {
                    name: "Mizan",
                    email: "mizan@ph.com"
                },
                {
                    name: "Imun",
                    email: "imun@ph.com"
                }
            ]
        });

        console.log(insertUsers)


        // retrive all users
        const users = await prisma.user.findMany({
            where:{
                email: {
                    contains: "ph" ,// case insensitive by default
                    mode: "insensitive" // optional, can be "default" or "insensitive"
                }
                // name: {
                //     contains: "mi" ,// case insensitive by default
                //     mode: "insensitive" // optional, can be "default" or "insensitive"
                // }
            },
            orderBy:{
                id: "asc"
            }
        })
        console.log(users)







    }


others()