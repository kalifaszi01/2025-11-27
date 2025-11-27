import pool  from '../db.js';

//id	student_id	course_id	enrolled_at	

export const getAllEnrollments = async () => {
    const [rows] = await pool.query('SELECT * FROM enrollments');
    return rows;
};

export const createEnrollment = async (enrollmentData) => {
    const { student_id, course_id, enrolled_at } = enrollmentData;
    const [result] = await pool.query(
        'INSERT INTO enrollments (student_id, course_id, enrolled_at) VALUES (?, ?, ?)',
        [student_id, course_id, enrolled_at]
    );
    return { id: result.insertId, ...enrollmentData };
};

export const updateEnrollment = async (id, enrollmentData) => {
    const { student_id, course_id, enrolled_at } = enrollmentData;
    await pool.query(
        'UPDATE enrollments SET student_id = ?, course_id = ?, enrolled_at = ? WHERE id = ?',
        [student_id, course_id, enrolled_at, id]
    );
    return { id, ...enrollmentData };
};

export const deleteEnrollment = async (id) => {
    await pool.query('DELETE FROM enrollments WHERE id = ?', [id]);
    return { id };
};