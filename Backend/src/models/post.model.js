const mongoose=require("mongoose")

const postSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    image: {
        type: String,
        required: true
    },
    caption: {
        type: String,
        default: ""
    }
}, { 
    timestamps: true 
});

const postModel=mongoose.model("post",postSchema)

module.exports=postModel;