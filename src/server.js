import express from 'express';

const app = express();

const router = express.Router();

app.use(express.json());

let cars = [
    { id:1, name: 'Toyota', model: 'cammy', year: 2023, price: 4500000},
    { id:2, name: 'grgadr', model: 'cams€sermy', year: 2023, price: 7400000},
    { id:3, name: 'Toygwgdota', model: 'sdg', year: 2023, price: 5200000},
]

// app.get('/', (req, res)=>{
//     // res.send('Hello World');
//     res.json({message: 'Hello World'});
// })



router.get('/cars', (req, res) => {
    res.json(cars);
})



const PORT = 5001;
app.use('/api/v1', router);

app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})
