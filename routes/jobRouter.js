const express=require('express')
const jobController=require('../controllers/jobController')

const router=express.Router()

router.get('/data/getajob/:id', jobController.getaJob)
router.get('/data/getalljob', jobController.getAllJob)

router.post('/data/addjob', jobController.addJob)
router.put('/data/updatejob/:id', jobController.updateJob)

router.delete('/data/deletejob/:id', jobController.deleteJob)

module.exports=router