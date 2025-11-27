import express from 'express';
const app = express();

import cors from 'cors';
app.use(cors());
app.use(express.json());

import CoursesRoutes from './routes/CoursesRoutes.js';
import EnrollmentsRoutes from './routes/EnrollmentsRoutes.js';
import StudentsRoutes from './routes/StudentsRoutes.js';

app.use('/courses', CoursesRoutes);
app.use('/enrollments', EnrollmentsRoutes);
app.use('/students', StudentsRoutes);





app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});