// Local development only. On Vercel, api/index.js is used instead.
const app = require('./app');
const port = process.env.PORT || 3001;
app.listen(port, () => console.log(`Server running on port ${port}`));
