const express = require('express');
const router = express.Router();
const Person = require('../models/Person');

// Display all people
router.get('/', async (req, res) => {
    const people = await Person.find();
    res.render('index', { people });
});

// Form to create a person
router.get('/create', (req, res) => {
    res.render('create');
});

// Handle POST to create person
router.post('/', async (req, res) => {
    const { name, age, gender, mobile } = req.body;
    const person = new Person({ name, age, gender, mobile });
    await person.save();
    res.redirect('/person');
});

// Form to edit a person
router.get('/edit/:id', async (req, res) => {
    const person = await Person.findById(req.params.id);
    res.render('edit', { person });
});

// Handle PUT to update person
router.put('/:id', async (req, res) => {
    const { name, age, gender, mobile } = req.body;
    await Person.findByIdAndUpdate(req.params.id, { name, age, gender, mobile });
    res.redirect('/person');
});

// Form to delete a person
router.get('/delete/:id', async (req, res) => {
    const person = await Person.findById(req.params.id);
    res.render('delete', { person });
});

// Handle DELETE
router.delete('/:id', async (req, res) => {
    await Person.findByIdAndDelete(req.params.id);
    res.redirect('/person');
});

module.exports = router;
