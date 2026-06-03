const express = require('express');
const mysql = require('mysql2');

const app = express();

app.use(express.json());
app.use(express.static('public'));


// Database Connection
const db = mysql.createConnection({

    host: 'localhost',
    user: 'root',
    password: '',
    database: 'netflixdb'

});


// Connect Database
db.connect((err) => {

    if (err) {
        console.log(err);
        return;
    }

    console.log("MySQL Connected ✅");

});


// ➕ Add Subscription
app.post('/addPlan', (req, res) => {

    const {
        planname,
        monthlyprice,
        videoquality,
        screens,
        status
    } = req.body;

    const sql = `
        INSERT INTO subscription
        (planname, monthlyprice, videoquality, screens, status)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            planname,
            monthlyprice,
            videoquality,
            screens,
            status
        ],
        (err) => {

            if (err) {
                console.log(err);
                return res.status(500).send("Database Error");
            }

            res.send("Subscription Added ✅");

        }
    );

});


// 📄 Get All Plans
app.get('/plans', (req, res) => {

    const sql = "SELECT * FROM subscription";

    db.query(sql, (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).send("Database Error");
        }

        res.json(result);

    });

});


// ✏️ Update Subscription
app.put('/update/:id', (req, res) => {

    const {
        planname,
        monthlyprice,
        videoquality,
        screens,
        status
    } = req.body;

    const id = req.params.id;

    const sql = `
        UPDATE subscription
        SET
        planname = ?,
        monthlyprice = ?,
        videoquality = ?,
        screens = ?,
        status = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [
            planname,
            monthlyprice,
            videoquality,
            screens,
            status,
            id
        ],
        (err) => {

            if (err) {
                console.log(err);
                return res.status(500).send("Database Error");
            }

            res.send("Subscription Updated ✅");

        }
    );

});


// ❌ Delete Subscription
app.delete('/delete/:id', (req, res) => {

    const sql =
    "DELETE FROM subscription WHERE id = ?";

    db.query(
        sql,
        [req.params.id],
        (err) => {

            if (err) {
                console.log(err);
                return res.status(500).send("Database Error");
            }

            res.send("Subscription Deleted ✅");

        }
    );

});


// Server Start
app.listen(3000, () => {

    console.log(
        "Server Running On http://localhost:3000"
    );

});