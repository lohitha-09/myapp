/* GET home page */
const index = (req, res) => {
    res.render('index', { 
        title: 'Home',
        rollNo: '23eg106a34',
        name: 'Lohitha'
    });
};

/* GET about page */
const about = (req, res) => {
    res.render('about', { 
        title: 'About',
        content: 'Welcome to my Express application'
    });
};

module.exports = {
    index,
    about
};