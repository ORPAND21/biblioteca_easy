import mysql from "mysql2/promise"

export const pool = mysql.createPool({
    host: "localhost",
    database: "biblioteca_easy",
    port: "3306",
    user: "orlando",
    password: "El_qpro2020",
    waitForConnections: true,
    connectionLimit: 10, // Máximo de conexiones simultáneas
    queueLimit: 0 // 0 = sin límite de espera
})

async function probarConexionConLaBaseDeDatos() {
    try {
        const connection = await pool.getConnection();
        console.log('✅ Conexión a la base de datos exitosa');
        connection.release();
    } catch (error) {
        console.error('❌ Error al conectar con la base de datos:', error.message);
    }
}

probarConexionConLaBaseDeDatos()