
const job = require('../models/jobModels')


//read
exports.getaJob = async (req, res) => {

    const { id } = req.params
    try {
        const aJob = await job.findById(id)
        res.status(200).json(aJob)
    }
    catch (err) {
        res.status(500).json({ "message": "Server Error" + err })
    }
}

exports.getAllJob = async (req, res) => {
    try {
        const allJob = await job.find()
        res.status(200).json(allJob)
    }
    catch (err) {
        res.status(500).json({ "message": "Server Error" + err })
    }

}

//Add
exports.addJob = async (req, res) => {

    const { userId, jobTitle, companyName, location, salary, jobType, description } = req.body
    try {
        const newJob = new job({ userId, jobTitle, companyName, location, salary, jobType, description })

        await newJob.save()
        res.status(201).json({ message: "Job Saved Successfully", newJob })
    } catch (err) {
        res.status(500).json({ message: "Server Error", err })
    }
}


//update
exports.updateJob = async (req, res) => {

    const { id } = req.params

    try {

        const updatedJob = await job.findByIdAndUpdate(id, req.body, { new: true })
        res.status(200).json({ message: "Job Updated Successfully", updatedJob })

    } catch (err) {

        res.status(500).json({
            message: "Server Error", err
        })
    }
}

//delete
exports.deleteJob = async (req, res) => {

    const { id } = req.params

    try {
        await job.findByIdAndDelete(id)

        res.status(200).json({
            message: "Job Deleted"
        })

    } catch (err) {

        res.status(500).json({
            message: "Server Error",
            err
        })
    }
}