import express from 'express';
import { saveContract } from '../controllers/contract.controller';

const router = express.Router();

router.route('/').post(saveContract);

export default router;
