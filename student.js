const express = require('express');
const app = express();

app.use(express.json());

let students =[
    {id:1,name:'John',mobileNo:1111111111,address:'123 Main St',age:20},
    {id:2,name:'Jane',mobileNo:2222222222,address:'456 Oak Ave',age:25},
    {id:3,name:'Doe',mobileNo:3333333333,address:'789 Pine Rd',age:22}
];

//=========create==============

app.post('/students', (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        mobileNo: req.body.mobileNo,
        address: req.body.address,
        age: req.body.age
    }
    
    students.push(newStudent);
    res.send(newStudent);
});

//=========read==============

app.get('/students',(req,res) =>{
    res.send(students);
});

//Find student with id 2 (find)
app.get('/students/:id',(req,res) =>{
    const st = students.find(u => u.id == req.params.id);
    if(!st) return res.status(404).send('Student not found');
    res.send(st);
});



// Extract only names (map)
// app.get('/students/:name',(req,res) =>{
//     const n = students.map(u => u.name);
//     if(!n) return res.status(404).send('Student not found');
//     res.send(n);
// });

// //Get students above age 21 (filter)
// app.get('/students/above21',(req,res) =>{
//     const above21 = students.filter(u => u.age > 21);
//     if(!above21){return res.status(404).send('Student not found')};
//     res.send(above21);
// });

//=========update==============

app.put('/students/:id',(req,res) => {
    const st = students.find(u => u.id == req.params.id);
    if(!st) return res.status(404).send('Student not found');
    st.name = req.body.name;
    st.mobileNo = req.body.mobileNo;
    st.address = req.body.address;
    st.age = req.body.age;
    res.send(st);
});

//=========delete==============

app.delete('/students/:id',(req,res) => {
    students = students.filter(u => u.id != req.params.id);
    res.send('student deleted')
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
