const Pool = require ('pg').Pool
const pool = new Pool({
    user:"postgres",
    password: '99mahuzu',
    host: "localhost",
    port: 5432,
    database: "tech_users"




});

module.exports = pool;