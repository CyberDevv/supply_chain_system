import asyncHandler from 'express-async-handler';
import { StatusCodes } from 'http-status-codes';
import Contract from '../models/contract.models';

//  save contract details controller
export const saveContract = asyncHandler(async (req, res) => {
   const { name, abi, address } = req.body;

   // check if contract already exists in db
   await Contract.findOneAndDelete({ name });

   // save contract
   await Contract.create({
      name,
      abi,
      address,
   });

   res.status(StatusCodes.OK).json({
      success: true,
   });
});
