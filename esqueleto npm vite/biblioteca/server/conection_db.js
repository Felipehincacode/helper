import mysql from 'mysql2/promise'; // Importing mysql2 for promise-based MySQL connections


const pool =  mysql.createPool(
    {
       host: "localhost", 
       database: 'yosolito',
       port: '3306',
       user: 'root',
       password: '07002',
       connectionLimit:10,
       waitForConnections: true,
       queueLimit:0
    }
);

 async function probarconexionconlabasededatos(){
try {
    const connection = await pool.getConnection();
    console.log('funcionaaaa');
    connection.release();
    }
catch (error){
    console.error('no funciona :c', error.message);
}
}

probarconexionconlabasededatos();