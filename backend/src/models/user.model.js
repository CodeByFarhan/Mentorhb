const bcrypt = require("bcrypt");
const { Schema, model } = require("mongoose");

const userSchema = new Schema(
  {
    photoUrl: {
      type: Schema.Types.String,
      default: "https://th.bing.com/th?id=OIF.%2fyq1F2P3c8Wd9RPYaPMhyA&w=294&h=180&c=7&r=0&o=5&dpr=1.3&pid=1.7",
    },
    name: {
      type: Schema.Types.String,
      required: true,
      trim: true,
    },
    username: {
      type: Schema.Types.String,
      required: true,
      trim: true,
      unique: true,
    },
    email: {
      type: Schema.Types.String,
      unique: true,
      required: true,
      trim: true,
    },
    password: {
      type: Schema.Types.String,
      required: true,
      select: false,
    },
    verified: {
      type: Schema.Types.Boolean,
      default: false,
    },
    role: {
      type: Schema.Types.String,
      enum: ["mentor", "student"],
      default: null, // Initially null, can be set later
    },
    profile: {
      tags: {
        type: [Schema.Types.String],
        default: ["ENGINEER", "DEVELOPER"],
      },
      title: {
        type: Schema.Types.String,
        default: "STUDENT",
      },
      bio: {
        type: Schema.Types.String,
        default: "SIWAN (BIHAR)",
      },
      college: {
        type: Schema.Types.String,
        default: "MMDU",
      },
      social: {
        linkedin: {
          type: Schema.Types.String,
          default: "https://www.linkedin.com/in/arif-abbas-703034255/",
        },
        github: {
          type: Schema.Types.String,
          default: "https://github.com/Arifabbas12",
        },
        twitter: {
          type: Schema.Types.String,
          default: "https://x.com/?logout=1739345134184&mx=2",
        },
        facebook: {
          type: Schema.Types.String,
          default: "https://www.facebook.com/",
        },
        instagram: {
          type: Schema.Types.String,
          default: "https://www.instagram.com/abbasarif647/",
        },
      },
    },
  },
  { timestamps: true }
);

// Instance method to compare passwords
userSchema.methods.isPasswordMatch = async function (password) {
  return bcrypt.compare(password, this.password);
};

// Pre-save hook to hash password
userSchema.pre("save", async function (next) {
  if (this.isModified("password")) {
    this.password = await bcrypt.hash(this.password, 8);
  }
  next();
});

// Index for email field


const UserModel = model("User", userSchema);
module.exports = UserModel;
