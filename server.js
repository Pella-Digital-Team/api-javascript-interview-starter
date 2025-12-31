import dotenv from 'dotenv';
import app from './app.js';

// Load environment variables from config folder
dotenv.config({ path: './config/.env' });

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV}`);
});
