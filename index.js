import express from 'express';
import { handelUsers } from './Contoller/userscontroller.js';
const app = express();

app.set('view engine','ejs');
//routes
app.get('/users',handelUsers);

app.listen(8000);