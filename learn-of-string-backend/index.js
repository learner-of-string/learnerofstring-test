import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import { MongoClient, ServerApiVersion, ObjectId } from "mongodb";
dotenv.config();

// initiate express server
const app = express();
const port = process.env.PORT || 3000;

// middleware for cors and json
app.use(cors("*"));
app.use(express.json());

const uri =
    "mongodb+srv://learner-of-string:AZ7IM17a1AWz08l5@cluster0.3qd3fgh.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    },
});

async function run() {
    try {
        // Connect the client to the server	(optional starting in v4.7)
        // await client.connect();
        // Send a ping to confirm a successful connection
        // await client.db("admin").command({ ping: 1 });
        console.log(
            "Pinged your deployment. You successfully connected to MongoDB!"
        );

        const db = client.db("learnerOfString");
        const usersCollection = db.collection("usersCollection");
        const coursesCollection = db.collection("coursesCollection");

        app.post("/users/create", async (req, res) => {
            const user = req.body;
            const existingUser = await usersCollection.findOne({
                email: user.email,
            });
            if (existingUser) {
                console.log("User already exists", existingUser);
                return res.status(400).send({
                    message: "User already exists",
                    acknowledged: false,
                });
            } else {
                const result = await usersCollection.insertOne(user);
                res.status(200).send(result);
            }
        });

        app.get("/users/:email", async (req, res) => {
            const email = req.params.email;
            const user = await usersCollection.findOne({ email });
            res.send(user);
        });

        app.get("/courses", async (req, res) => {
            const { email, userRole } = req.query;

            if (!email || !userRole) {
                return res
                    .status(400)
                    .send({ message: "Email and userRole are required" });
            }

            // Find user by email in usersCollection
            if (userRole === "teacher") {
                const courses = await coursesCollection
                    .find({ teacherEmail: email })
                    .toArray();
                return res.send(courses);
            } else if (userRole === "student") {
                const courses = await coursesCollection
                    .find({ student: { $in: [email] } })
                    .toArray();
                return res.send(courses);
            } else {
                return res.status(400).send({ message: "Invalid user role" });
            }
        });

        app.post("/courses", async (req, res) => {
            const {
                title,
                description,
                startAt,
                thumbnailImgUrl,
                teacherEmail,
                student = [],
            } = req.body;

            if (
                !title ||
                !description ||
                !startAt ||
                !thumbnailImgUrl ||
                !teacherEmail
            ) {
                return res
                    .status(400)
                    .send({ message: "Missing required class fields" });
            }

            const coursePayload = {
                title,
                description,
                startAt: new Date(startAt),
                thumbnailImgUrl,
                teacherEmail,
                student: Array.isArray(student) ? student : [],
            };

            try {
                const result = await coursesCollection.insertOne(coursePayload);
                res.status(201).send(result);
            } catch (error) {
                console.error("Failed to create course:", error);
                res.status(500).send({ message: "Failed to create class" });
            }
        });

        app.get("/courses/:id", async (req, res) => {
            const id = req.params.id;
            try {
                const course = await coursesCollection.findOne({
                    _id: new ObjectId(id),
                });
                if (!course) {
                    return res
                        .status(404)
                        .send({ message: "Course not found" });
                }
                res.send(course);
            } catch (error) {
                res.status(400).send({ message: "Invalid course ID" });
            }
        });

        app.get("/students", async (req, res) => {
            try {
                const students = await usersCollection
                    .find({ role: "student" })
                    .toArray();
                return res.send(students);
            } catch (error) {
                return res
                    .status(400)
                    .send({ message: "Failed to get students" });
            }
        });
    } finally {
        // Ensures that the client will close when you finish/error
        // await client.close();
    }
}
run().catch(console.dir);

// start server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
