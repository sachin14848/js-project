const {sendErrorResponse, sendSuccessResponse} = require("../utils/response");
const AppointmentModel = require("../models/appointment-models");

const bookAppointment = async (req, res) => {
  const { name, email, phone, appointmentDate, appointmentTime } = req.body;
  try {
    const newAppointment = await AppointmentModel.create({
      name,
      email,
      phoneNumber: phone,
      appointmentDate,
      appointmentTime
    });
    return sendSuccessResponse(res, newAppointment);
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
}

const getAllAppointments = async (req, res) => {
    try {
        const appointments = await AppointmentModel.findAll();
        return sendSuccessResponse(res, appointments);
    } catch (error) {
        return sendErrorResponse(res, { message: error.message });
    }
}

const deleteAppointment = async (req, res) => { 
  try {
    const appointmentId = req.params.id;
    const deletedAppointment = await AppointmentModel.destroy({
      where: { id: appointmentId }
    });

    if (deletedAppointment) {
      return sendSuccessResponse(res, { message: "Appointment deleted successfully." });
    } else {
      return sendErrorResponse(res, { message: "Appointment not found." });
    }
  } catch (error) {
    return sendErrorResponse(res, { message: error.message });
  }
}

module.exports = {
  bookAppointment,
  getAllAppointments,
  deleteAppointment
};