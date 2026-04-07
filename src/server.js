const express = require('express');
const cors = require('cors');
const pool = require('./db/connection');
const supplierRoute = require('./routes/supplierRoute')
const inventoryRoute = require('./routes/inventoryRoute');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/supplier', supplierRoute );
app.use('/inventory', inventoryRoute);

app.listen(PORT, () => {
    if(pool){
        console.log('Database successfully connected....');  
    }
    console.log(`Server is running on port ${PORT}...`);
}   
);

