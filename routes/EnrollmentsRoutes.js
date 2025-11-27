import express from 'express';
import * as EnrollmentsModel from '../model/EnrollmentsModel.js';
import e from 'express';
const EnrollmentsRoutes = express.Router();

EnrollmentsRoutes.get('/', async (req, res) => {
  const enrollments = await EnrollmentsModel.getAllEnrollments();
  res.json(enrollments);
  try {
    const enrollments = await EnrollmentsModel.getAllFutars();
    res.status(201).send(enrollments);
    if (!rows) {
        res.status(404).send({ error: 'Futars not found' });
    }
} catch (error) {
    res.status(501).send({ error: 'Internal Server Error' });
}
});

EnrollmentsRoutes.post('/', async (req, res) => {
    const enrollmentData = req.body;
    try {
        const newEnrollment = await EnrollmentsModel.createEnrollment(enrollmentData);
        res.status(201).json(newEnrollment);
        if (!rows) {
            res.status(404).json({ error: 'Enrollment could not be created' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to create enrollment' });
    }
    });

EnrollmentsRoutes.put('/:id', async (req, res) => {
    const enrollmentId = req.params.id;
    const enrollmentData = req.body;
    try {
        const updatedEnrollment = await EnrollmentsModel.updateEnrollment(enrollmentId, enrollmentData);
        res.status(200).json(updatedEnrollment);
        if (!rows) {
            res.status(404).json({ error: 'Enrollment not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to update enrollment' });
    }
    });

EnrollmentsRoutes.delete('/:id', async (req, res) => {
    const enrollmentId = req.params.id;
    try {
        const deletedEnrollment = await EnrollmentsModel.deleteEnrollment(enrollmentId);
        res.status(200).json(deletedEnrollment);
        if (!rows) {
            res.status(404).json({ error: 'Enrollment not found' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete enrollment' });
    }
    });
    export default EnrollmentsRoutes;