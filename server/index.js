import cors from 'cors';
import * as dotenv from 'dotenv';
import express from 'express';
import helmet from 'helmet';
import xss from 'xss-clean';
import { error404 } from './controllers/404.controller';
import {
   errorHandlerMiddleware,
   loginRequired,
   requestLogger,
   verifyJwt,
} from './middlewares';
import connectDB from './utils/dbConnect';
import logger from './utils/winston';
import('express-async-errors');
import authRoutes from './routes/auth.routes';
import ordersRoutes from './routes/order.routes';
import contractRoutes from './routes/contract.routes';

dotenv.config();
const app = express();

// setups
app.use(cors());
app.use(helmet());
app.use(xss());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// jwt setup
app.use(verifyJwt);

// logger middleware
app.use(requestLogger);

// routes
app.use('/ping', (req, res) => res.json({ msg: 'pong' }));
app.use('/auth', authRoutes);
app.use('/orders', ordersRoutes, loginRequired);
app.use('/contract', contractRoutes);
app.use(error404);

// error handler
app.use(errorHandlerMiddleware);

// server setup
const start = async () => {
   try {
      await connectDB(process.env.MONGODB_URI);
      app.listen(
         process.env.PORT,
         logger.info(`Server is running on port ${process.env.PORT}`)
      );
   } catch (error) {
      logger.error(error);
   }
};

start();
