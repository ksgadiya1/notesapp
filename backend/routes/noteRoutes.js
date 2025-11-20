import express from 'express'

import notes from '../model/notes.js'
// import notes from '../model/notes';



const router = express.Router()

// adding notes
router.post('/notes', async(req, res) =>{
    try {
        const {title, content } = req.body;
        const newNote = await notes.create({title, content});
        // res.status(201).json({message: error.message})
        res.status(201).json(newNote)
        console.log("hello bro kya haal chaala ")

        

    } catch (error) {
        res.status(500).json({message: error.message})

        
    }
})

// get all notes

router.get('/notes', async(req, res) => {
    try {
        const note = await notes.find();
        res.json(note)
    } catch (error) {
        res.status(500).json({message: error.messgae})
        
    }
})

export default router;