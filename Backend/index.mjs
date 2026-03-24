import express from 'express'
import cors from 'cors';
import mongoose from 'mongoose';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import Users from './Schema.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

var app = express();
app.use(express.json({ limit: '10mb' }));
app.use(cors());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.listen(3000);

// Multer config — store files in /uploads with original extension
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => {
        const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
        cb(null, unique + path.extname(file.originalname));
    }
});
const upload = multer({ storage });
mongoose.connect('mongodb://localhost/ems').then(() => {
    console.log("Connected DB");
}).catch((err) => {
    console.log(err);
});
// Upload image — returns the accessible URL
app.post('/upload-image', upload.single('image'), (req, res) => {
    if (!req.file) return res.status(400).json({ msg: 'No file uploaded' });
    const imageUrl = `http://localhost:3000/uploads/${req.file.filename}`;
    res.json({ imageUrl });
});

app.post('/newUsers', async (req, res) => {
    try {
        var new_User = new Users(req.body);
        await new_User.save();
        res.json({ msg: "sucess" })
    } catch (err) {
        console.log(err);
    }
})
app.get('/users', async (req, res) => {
    try {
        var Overall_users = await Users.find();
        res.send(Overall_users);
    } catch (err) {
        console.log(err);

    }
})
app.get('/departmentcount', async (req, res) => {
    const result = await Users.aggregate([
        {
            $group: {
                _id: `$department`,
                totalEmpolyees: { $sum: 1 }
            }
        }
    ])
    res.json(result)
})
const EmployeeSchema = new mongoose.Schema({
    employeeId: String,
    department: String,
    projectName: String,
    description: String,
    startDate: String,
    endDate: String,
    status: {
        type: String,
        default: 'Pending'
    }
})

const Employee = mongoose.model("Employee", EmployeeSchema)
const DepartmentSchema = new mongoose.Schema({
    name: String
})

const Department = mongoose.model("Department", DepartmentSchema)
app.get("/departments", async (req, res) => {

    const departments = await Department.find()

    res.json(departments)

})
app.get("/employees/:department", async (req, res) => {

    const dept = req.params.department

    const employees = await Employee.find({ department: dept })

    res.json(employees)

})
app.post("/create-project", async (req, res) => {
    try {
        const newProjectEmployee = new Employee(req.body)
        await newProjectEmployee.save()
        res.json("Employee Project Stored Successfully")
    } catch (err) {
        console.log(err)

    }
})

app.get('/employees', async (req, res) => {

    try {
        var emp_project =await Employee.find();
        res.json(emp_project)
    } catch (err) {
        console.log(err);

    }

})

var leaveSchema = new mongoose.Schema(
    {
        employeeId:String,
        name:String,
        leaveType:String,
        fromDate:String,
        toDate:String,
        reason:String,
        status:String
    }
)

var leave = mongoose.model("leave",leaveSchema);
app.post('/leaves',async(req,res)=>{
    try{
        var newleave = new leave(req.body)
        await newleave.save();
        res.json("data stored sucessfully")
    }catch(err){
        console.log(err);
        
    }
});

app.get('/leaves',async(req,res)=>{
    try{
        var leavesdetail = await leave.find();
        res.json(leavesdetail)
    }catch(err){
        console.log(err);        
    }
})
app.patch("/leaves/:id", async (req, res) => {

    const updated = await leave.findByIdAndUpdate(
        req.params.id,
        { status: req.body.status },
        { new: true }
    )

    res.json(updated)
});

// app.get('/project',async(req,res)=>{
//     try{
//         var projectdetail =await Employee.find();
//         res.json(projectdetail)
//     }catch(err){
//         console.log(err);
//     }
// })

app.put("/employees/:id", async (req,res)=>{

    try{

        const updatedProject = await Employee.findByIdAndUpdate(
            req.params.id,
            { status: req.body.status },
            { new:true }
        )

        res.json(updatedProject)

    }
    catch(err){
        res.status(500).json(err)
    }

})

app.put('/emp/:id', async (req, res) => {
    try {
        const updated = await Users.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(updated);
    } catch (err) {
        res.status(500).json(err);
    }
});

// ── ATTENDANCE ──
const attendanceSchema = new mongoose.Schema({
    employeeId: String,
    name: String,
    date: String,
    loginTime: String,
    logoutTime: { type: String, default: null }
});
const Attendance = mongoose.model('Attendance', attendanceSchema);

app.post('/attendance/login', async (req, res) => {
    try {
        const { employeeId, name, loginTime } = req.body;
        const date = new Date(loginTime).toLocaleDateString('en-GB');
        const existing = await Attendance.findOne({ employeeId, date });
        if (existing) return res.json(existing);
        const record = new Attendance({ employeeId, name, date, loginTime });
        await record.save();
        res.json(record);
    } catch (err) { res.status(500).json(err); }
});

app.patch('/attendance/logout/:employeeId', async (req, res) => {
    try {
        const { logoutTime } = req.body;
        const date = new Date(logoutTime).toLocaleDateString('en-GB');
        const record = await Attendance.findOneAndUpdate(
            { employeeId: req.params.employeeId, date },
            { logoutTime },
            { new: true }
        );
        res.json(record);
    } catch (err) { res.status(500).json(err); }
});

app.get('/attendance', async (req, res) => {
    try {
        const records = await Attendance.find().sort({ _id: -1 });
        res.json(records);
    } catch (err) { res.status(500).json(err); }
});

// ── NOTIFICATIONS ──
const notifSchema = new mongoose.Schema({
    employeeId: String,
    type: { type: String, default: 'project' }, // 'project' | 'leave' | 'login' | 'logout'
    projectName: String,
    status: String,
    message: String,
    createdAt: { type: Date, default: Date.now }
});
const Notification = mongoose.model('Notification', notifSchema);

app.post('/notifications', async (req, res) => {
    try {
        const notif = new Notification(req.body);
        await notif.save();
        res.json(notif);
    } catch (err) { res.status(500).json(err); }
});

app.get('/notifications', async (req, res) => {
    try {
        const notifs = await Notification.find().sort({ createdAt: -1 }).limit(50);
        res.json(notifs);
    } catch (err) { res.status(500).json(err); }
});

app.delete('/notifications/:id', async (req, res) => {
    try {
        await Notification.findByIdAndDelete(req.params.id);
        res.json({ msg: 'deleted' });
    } catch (err) { res.status(500).json(err); }
});