import pool from '../db.js';


export const createCourse = async (courseData) => {
    const { title, description } = courseData;
    const [result] = await pool.query(
        'INSERT INTO courses (title, description) VALUES (?, ?)',
        [title, description]
    );
    return result;
};

export const getAllCourses = async () => {
    const [rows] = await pool.query('SELECT * FROM courses');
    return rows;
};

export const updateCourse = async (courseId, courseData) => {
    const { title, description} = courseData;
    const [result] = await pool.query(
        'UPDATE courses SET title = ?, description = ?,  WHERE id = ?',
        [title, description, courseId]
    );
    return result;
};
export const deleteCourse = async (courseId) => {
    const [result] = await pool.query(
        'DELETE FROM courses WHERE id = ?',
        [courseId]
    );
    return result;
};

