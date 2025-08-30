const mongoose = require('mongoose');

async function connectDB(){
    try{
        await mongoose.connect('dbb ')
        console.log('Mongo db connection successful')
    }catch(err){
        console.log('failed to fetch ', err)
    }
}

module.exports = connectDB;
