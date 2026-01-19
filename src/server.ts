import './config/env'; // must be first
import app from './app';

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Asadrix backend running on port ${PORT}`);
});
