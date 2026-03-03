const cors = require("cors")
const express = require("express")
const pool = require("./indexbd.js")
const bcrypt = require("bcryptjs")
const PORT = process.env.PORT || 5000
const app = express()
const axios = require("axios");


app.use(cors())
app.use(express.json())
app.get("/table1", async (req, res) => {
    try {
        const addToods = await pool.query("SELECT * FROM table1")
        res.json(addToods.rows)
    }
    catch(err) {
        console.error(err.message)
        res.status(500).json({ error: "Server error" })
    }
})

app.post("/seo-request", async (req, res) => {
    try {
        const { name, email, website, agreement } = req.body;

        // Валидация
        if (!name || !email || !website) {
            return res.status(400).json({
                success: false,
                message: "Все поля обязательны для заполнения"
            });
        }

        if (!agreement) {
            return res.status(400).json({
                success: false,
                message: "Необходимо принять соглашение"
            });
        }

        const result = await pool.query(
            `INSERT INTO seo_requests (name, email, website, agreement)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [name, email, website, agreement]
        );

        res.json({
            success: true,
            message: "Заявка на SEO анализ отправлена!",
            data: result.rows[0]
        });

    } catch (err) {
        console.error("SEO request error:", err.message);
        res.status(500).json({
            success: false,
            message: "Ошибка сервера"
        });
    }
});
app.post("/seo-request2", async (req, res) => {
  try {
    const { name, email, website } = req.body;

    if (!name || !email || !website) {
      return res.status(400).json({
        success: false,
        message: "Все поля обязательны"
      });
    }

    const result = await pool.query(
      `INSERT INTO free_seo_requests (name, email, website)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [name, email, website]
    );

    res.json({
      success: true,
      message: "Заявка успешно отправлена",
      data: result.rows[0]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Ошибка сервера"
    });
  }
});

app.post("/career-request", async (req, res) => {
  try {
    const { name, phone, email } = req.body;

    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name and phone required"
      });
    }

    const result = await pool.query(
      `INSERT INTO career_requests (name, phone, email)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [name, phone, email || null]
    );

    res.json({
      success: true,
      data: result.rows[0]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});



app.post("/api/ready", async (req, res) => {
  try {
    const {
      service,
      firstName,
      lastName,
      email,
      phone,
      company,
      budget,
      message
    } = req.body;

    const result = await pool.query(
      `INSERT INTO ready_requests
       (service, first_name, last_name, email, phone, company, budget, message)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
       RETURNING *`,
      [service, firstName, lastName, email, phone, company, budget, message]
    );

    res.json({ success: true });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000")
})