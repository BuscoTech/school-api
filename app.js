const express = require('express'); 
const app = express(); 
app.use(express.json());
let students = [ 
    {
    id: 1, 
    name: "Blessing", 
    age: 5, 
    class: "Nursery 1"
}, 
    { 
    id: 2, 
    name: "John", 
    age: 10, 
    class: "Nursery 2"
},

    { 
    id: 3, 
    name: "Peter", 
    age: 15, 
    class: "Nursery 3"
},

    { 
    id: 6, 
    name: "Faith", 
    age: 20, 
    class: "Nursery 2"
}

];

app.get('/students', (req, res) => { res.json(students); });

app.get('/students/:id', (req, res) => { const id = parseInt(req.params.id); 
    const student = students.find(student => student.id === id); 
    if (!student) { return res.status(404).json({ message: "Student not found" }); 
} 
res.json(student);
 }
);

app.post('/students', (req, res) => { const newStudent = { id: students.length + 1, name: req.body.name, age: req.body.age, class: req.body.class }; 
students.push(newStudent); res.status(201).json(newStudent); 
}
);

app.put('/students/:id', (req, res) => { const id = parseInt(req.params.id); 
    const student = students.find(student => student.id === id); 
    if (!student) { return res.status(404).json({ message: "Student not found" }); 
}
 student.name = req.body.name; student.age = req.body.age;
  student.class = req.body.class; res.json(student); 
}
);


app.delete('/students/:id', (req, res) => { const id = parseInt(req.params.id); 
    const studentIndex = students.findIndex(student => student.id === id); 
    if (studentIndex === -1) { return res.status(404).json({ message: "Student not found" }

    ); 
} const deletedStudent = students.splice(studentIndex, 1); 
res.json({ message: "Student deleted successfully", student: deletedStudent[0] }

); 

}

);

app.listen(3000, () => { console.log('Server is running on port 3000'); }); 

