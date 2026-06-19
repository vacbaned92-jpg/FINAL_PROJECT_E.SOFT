const express = require('express');
const cors = require('cors');
const branchRoutes = require('./routes/branches');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/branches', branchRoutes);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});