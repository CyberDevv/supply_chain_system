import bcrypt from 'bcrypt';
import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
   name: {
      type: String,
      required: 'Name is required',
   },
   email: {
      type: String,
      required: 'Email is required',
      unique: true,
      match: [
         /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
         'Please provide a valid email',
      ],
   },
   compnanyName: String,
   role: {
      type: String,
      enum: ['supplier', 'buyer'],
      required: 'Role is required',
   },
   hashPassword: {
      type: String,
      required: 'Password is required',
   },
   address: {
      type: String,
   },
   createdOn: {
      type: Date,
      default: Date.now,
   },
});

UserSchema.methods.comparePassword = (password, hashPassword) => {
   return bcrypt.compareSync(password, hashPassword);
};

export default mongoose.model('User', UserSchema);
