import { generateToken } from "../lib/utils.js";
import User from "../models/User.js";
import bcrypt from 'bcryptjs'
import cloudinary from "../lib/cloudinary.js";


//signup a new user
export const signup = async (req, res) => {
    const { fullName, email, password, bio } = req.body;

    try {
        //check ki sab data aaya hai from frontend
        if (!fullName || !email || !password || !bio) {
            return res.json({ success: false, message: "Missing Details" })
        }
        //check ki does same user already exists in the db
        const user = await User.findOne({ email })
        if (user) {
            return res.json({ success: false, message: "User already exists" })
        }

        //if naya user aaya

        //encypting password jo aaya user se aaya because we cant store password directly into the db we have to encrypt it
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt);

        //creating new user with User schema and hashed password 
        const newUser = await User.create({
            fullName, email, password: hashedPassword, bio
        });

        //token user authenticate karne ke liye
        const token = generateToken(newUser._id)
        res.json({ success: true, userData: newUser, token, message: "Account successfully created" })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: `Failed to create an account ${error.message} ` })
    }
}

//controller user login karne ke liye
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const userData = await User.findOne({ email })

        //compare if user ne dala hua pass and db wala pass is same or not 
        const isPasswordCorrect = await bcrypt.compare(password, userData.password)
        //check
        if (!isPasswordCorrect) {
            return res.json({ success: false, message: "Invalid credentials" })
        }
        //if password is correct 
        const token = generateToken(userData._id)
        res.json({ success: true, userData, token, message: "Login Successful" })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: `Failed to login ${error.message} ` })
    }
}

//controller to check if user is authenticated
export const checkAuth = (req, res) => {
    res.json({ success: true, user: req.user });
}

//controller jis se user can update its dp
export const updateProfile = async (req, res) => {
    try {
        const { profilePic, bio, fullName } = req.body;

        const userId = req.user._id
        let updatedUser;

        if (!profilePic) {
            updatedUser = await User.findByIdAndUpdate(userId, { bio, fullName }, { new: true });
        } else {
            const upload = await cloudinary.uploader.upload(profilePic)

            updatedUser = await User.findByIdAndUpdate(userId, { profilePic: upload.secure_url, bio, fullName }, { new: true })
        }
        res.json({ success: true, user: updatedUser })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}