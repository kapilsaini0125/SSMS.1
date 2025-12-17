import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const app= express();

app.use(cors());

app.use(express.json());

try {
    //812849c4-0709-4222-88ab-2b6680295f4f    kwvqxdxn
    await mongoose.connect("mongodb+srv://kapilsaini0125:SK0imtnncsqV6Qdr@cluster0.9uirnqe.mongodb.net/notes_db?retryWrites=true&w=majority&appName=Cluster0");
    console.log('Database has connected');
} catch (error) {
    console.log(error);
}

const AccountSchema = new mongoose.Schema({
    email: String,
    password: String
});
const Account= mongoose.model('Account', AccountSchema);

app.post('/signin', async (req, res) =>{
    console.log('hello from backend');
    const {e, p}= req.body;
    console.log(e, p);

    const newAccount= new Account({
        email: e,
        password: p
    })
    await newAccount.save();
    console.log(newAccount);
    res.status(200).json({message: 'user signed up successfully'});
});

app.get('/signin', async (req, res) =>{
    const {e, p}= req.query;
    console.log(e, p);

    const findAccount= await Account.findOne({
        email: e,
        password: p
    });
    console.log("user ",findAccount);
    res.json(findAccount);
    
});

app.listen(5000, () => {
    console.log("server is listening.");
});
