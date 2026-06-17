import mongoose from "mongoose";

import express from "express";

import { Student } from "./models/Student.js";

let con = await mongoose.connect('mongodb://localhost:27017/students')

const app = express()
const port = 3000

app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})


//-----------------creating new Student--------------------

app.post('/students', async (req, res) => {
  try {
    // console.log(req.body);

    // creating a new document
    const student = new Student(req.body); // THE MOST IMPORTANT PART 
    await student.save();

    // send response
    res.status(201).json({ message: "Student Added Successfully", student });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add student' });
  }
})

app.get('/students', async (req, res) => {
  try {
    const students = await Student.find(); // this will get all the students
    res.status(200).json(students); // printing the json data
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch students' });
  }
});


// -------------------- SEARCH BY NAME-----------------

app.get('/students/search', async (req,res)=>{
  try {
    const searchTerm = req.query.name;
    const students = await Student.find({
      name:{
        $regex: searchTerm,
      }
    });
    res.status(200).json(students);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to search students' });
  }
});


//--------------Find Student by id-----------------

app.get('/students/:id', async (req, res) => {
  try {
    const userId = req.params.id;
    const students = await Student.findById(userId);
    res.status(200).json(students);
  }
  catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Failed to fetch student with that id' })
  }
});


//-----------------UPDATE---------------------

app.put('/students/:id', async (req,res)=>{
  try {
    const userId = req.params.id;
    const updatedData = req.body;
    
    const student = await Student.findByIdAndUpdate(
      userId,
      updatedData,
      {new : true}
    );
    res.status(200).json(student);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update student' });
  }
});


// -----------------------DELETE---------------------


app.delete('/students/:id', async(req,res)=>{
  try {
    const userId = req.params.id;
    const student = await Student.findByIdAndDelete(userId); /// MOST IMPROTANT LINE TO REMEMBER  
    res.status(200).json({ message: "User Deleted Successfully", student });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete student' });
  }
});

