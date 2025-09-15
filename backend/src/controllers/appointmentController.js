const Appointment = require('../models/Appointment');

const createAppointment = async (req, res) => {
  try {
    const { date, reason } = req.body;
    const patient = req.user.id;

    const newAppointment = new Appointment({
      patient,
      date,
      reason,
    });

    await newAppointment.save();
    res.status(201).json({ msg: 'Appointment created successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find().populate('patient', 'name email');
    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};

module.exports = { createAppointment, getAppointments };