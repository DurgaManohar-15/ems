const express = require("express");
const app = express();
const cors = require("cors");
const connection = require("./db.js");

app.use(cors());
app.use(express.json());

app.get("/employees/:id", (req, res) => {
    const id = req.params.id;   // Get id from URL

    const sql = "SELECT * FROM employee WHERE id = ?";

    connection.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database Error",
                error: err
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Employee not found"
            });
        }

        res.status(200).json(result[0]); // Return single employee
    });
});
app.get("/employees", (req, res) => {
    const emp = "select * from employee";
    connection.query(emp, [], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database error",
                error: err,
            });
        } else {
            if (result.length === 0) {
                return res.status(404).json({
                    message: "Employee table is empty",
                    error: err
                });
            }
        }
        res.json(result);
    });

});

app.post("/employee", (req, res) => {
    const { name, salary } = req.body;

    const sql = "INSERT INTO employee (name, salary) VALUES (?, ?)";

    connection.query(sql, [name, salary], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database Error",
                error: err
            });
        }

        res.status(201).json({
            message: "Employee inserted successfully",
            id: result.insertId
        });
    });
});

app.delete("/employee/:id", (req, res) => {
    const id = req.params.id;
    const sql = "delete from employee where id = ?";

    connection.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(404).json({
                message: "no found",
                error: err
            });
        }
        res.status(200).json({
            message: "Deleted Successfully"
        });
    });
});

app.put("/employee/:id", (req, res) => {
    const id = req.params.id;
    const { name, salary } = req.body;
    const sql = "update employee set name=?,salary=? where id = ?";
    connection.query(sql, [name, salary, id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Database Error",
                error: err
            });
        }
        res.status(201).json({
            message: "updated SuccessFully"
        });
    });
});
app.get("/employee/:id", (req, res) => {
    const id = req.params.id;
    const sql = "select * from employee where id = ?";
    connection.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({
                error: err
            });
        }
        res.json(result[0]);
    });
});

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});