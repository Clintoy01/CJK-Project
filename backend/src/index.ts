import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import authRoutes    from './routes/auth.routes';
import roleRoutes    from './routes/role.routes';
import employeeRoutes from './routes/employee.routes';
import subjectRoutes from './routes/subject.routes';

const app = express();
const PORT = process.env.PORT || 5000;

// Handle BigInt global JSON serialization
(BigInt.prototype as any).toJSON = function () {
  return this.toString();
};

// Middlewares
app.use(cors());
app.use(express.json());

// Root Status Check
app.get('/', (req, res) => {
  res.json({ message: 'Backend is running smoothly!' });
});

// App API Routes Map
app.use('/api', authRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/subjects', subjectRoutes);

// Server Boot
app.listen(PORT, () => {
  console.log(`Server is running beautifully on port ${PORT}`);
});
