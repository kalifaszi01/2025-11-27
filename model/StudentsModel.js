import pool from '../db.js';

export const createStudent = async (studentData) => {
    const { name, email, birthdate } = studentData;
    const [result] = await pool.query(
        'INSERT INTO students (name, email, birthdate) VALUES (?, ?, ?)',
        [name, email, birthdate]
    );
    return result;
}

export const getAllStudents = async () => {
    const [rows] = await pool.query('SELECT * FROM students');
    return rows;
}
export const updateStudent = async (studentId, studentData) => {
    const { name, email, birthdate} = studentData;
    const [result] = await pool.query(
        'UPDATE students SET name = ?, email = ?, birthdate = ? WHERE id = ?',
        [name, email, birthdate, studentId]
    );
    return result;
};
export const deleteStudent = async (studentId) => {
    const [result] = await pool.query(
        'DELETE FROM students WHERE id = ?',
        [studentId]
    );
    return result;
};

