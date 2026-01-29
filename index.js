

const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');


const app = express();
app.use(express.json());
app.use(cors()); // чтобы разрешить запросы из React
const port = 5432; // порт сервера


// Настройки подключения к PostgreSQL
const pool = new Pool({
  user: 'postgres',
  password: '99mahuzu',
  host: 'localhost',
  port: 1920,
  database: 'tech_users',
  client_encoding: 'UTF8'
});
  

// API для получения данных из таблицы
app.get('/users', async (req, res) => {
  
  try {
    const result = await pool.query('select * from usersdata');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Ошибка сервера');
    
  }
});



app.get('/users/:id', async (req, res) => {
  const { id } = req.params;
  
  try {
    // Проверка валидности ID
    if (!id || isNaN(parseInt(id)) || parseInt(id) <= 0) {
      return res.status(400).json({ error: 'Неверный формат ID' });
    }
    
    const result = await pool.query('SELECT * FROM usersdata WHERE id = $1', [id]);
    
    // Проверка, найден ли пользователь
    if (result.rows.length === 0) {
      // Возвращаем пустой ответ со статусом 404
      return res.status(404).send(); // или res.status(404).end()
    }
    
    // Возвращаем найденного пользователя
    res.json(result.rows[0]);
    
  } catch (err) {
    console.error(err);
    res.status(500).send('Ошибка сервера');
  }
});


app.post('/applications', async (req, res) => {
   const {type, priority, place, number, message, name, surname, date, applicationid } = req.body;
  try {
   const result = await pool.query('INSERT INTO applications (type, priority, place, number, message, name, surname, date, applicationid) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)',
      [type, priority, place, number, message, name, surname, date, applicationid],
    );
     res.json(message);
  } catch (err) { 
    console.error(err);
    res.status(500).send('Ошибка сервера');
  }
});

app.post('/users', async (req, res) => {
   const { name, surname, login, password, jobTitle, number} = req.body;
  try {
   const result = await pool.query('INSERT INTO usersdata (name, surname, login, password, jobTitle, number) VALUES ($1, $2, $3, $4, $5, $6)',
      [name, surname, login, password, jobTitle, number],
    );
      res.json({ message: "Данные успешно добавлены" });
  } catch (err) { 
    console.error(err);
    res.status(500).send('Ошибка сервера');
  }
});


app.get('/applicationslist',async (req,res)=> {
try {
  const result = await pool.query('select * from Applications');
  res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Ошибка сервера');
    
  }
})


app.get('/root', async (req, res) => {
  try {
    const result = await pool.query('select * from rootData');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Ошибка сервера');
    
  }
});

app.patch('/users/:id', async (req, res) => {
  const { id } = req.params;
  const { name, surname, login, password } = req.body;

  
  if (!name || !surname || !login || !password) {
    return res.status(400).json({ error: 'Недостаточно данных для обновления' });
  }

  try {
    const result = await pool.query(
      `UPDATE usersdata 
       SET name=$1, surname=$2, login=$3, password=$4 
       WHERE id=$5 RETURNING *`,
      [name, surname, login, password, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }

    res.json({ message: 'Пользователь обновлён', user: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Ошибка при обновлении пользователя' });
  }
});




app.delete('/users/:id', async (req, res) => {
  const { id } = req.params;
 

    try {
    const result = await pool.query(
      `DELETE FROM usersdata WHERE id=$1`,[id]
    );
  } catch {
    console.log('ошибка')
  }
});



app.listen(port, () => {
  console.log(`Сервер работает на http://localhost:${port}`);
  
});

