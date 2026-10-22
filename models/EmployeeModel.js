const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
  {
   
    first_name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 254,
    },
    
    last_name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      maxlength: 254,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    position: {
      type: String,
      required: true,
      trim: true,
      maxlength: 254,
    },
    salary: {
      type: Number,
      required: true,
      trim: true,
      maxlength: 254,
    },
    date_of_joining: {
      type: Date,
      required: true
    },
    department: {
      type: String,
      required: true,
      trim: true,
      maxlength: 254,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      trim: true
    }
  },
  { timestamps: true },
);

module.exports = mongoose.model("Employee", employeeSchema);
