


import exspress from 'express'
import { readData } from '../utils/readListOfTerror.js'

const router = exspress.Router()


router.get('/', readData)


export default router;