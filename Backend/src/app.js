const express=require("express");
const multer=require("multer");
const uploadFile=require("./services/storage.service")
const postModel=require("./models/post.model")
const cors=require('cors')
const app=express()
app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const uplaod=multer({storage:multer.memoryStorage()})


app.post('/create-post',uplaod.single("image"),async(req,res)=>{

    // console.log(req.body);
    // console.log(req.file);

    const result=await uploadFile(req.file.buffer)
    const post=await postModel.create({
        name:req.body.name,
        image:result.url,
        caption:req.body.caption
    })
    return res.status(201).json({
        message:"Post Created Successfully",
        post
    })

})

app.get("/posts",async(req,res)=>{
    const posts=await postModel.find()

    return res.status(200).json({
        message:"Post Fetched Successfully",
        posts,
    })
})

app.put("/posts/:id", uplaod.single("image"), async (req, res) => {

    const postId = req.params.id;

    let updateData = {};

    if (req.body?.name) updateData.name = req.body.name;
    if (req.body?.caption) updateData.caption = req.body.caption;

    if (req.file) {
        const result = await uploadFile(req.file.buffer);
        updateData.image = result.url;
    }

    const updatedPost = await postModel.findByIdAndUpdate(
        postId,
        updateData,
        { returnDocument: "after" }
    );

    res.json(updatedPost);

});

app.delete("/posts/:id",async(req,res)=>{
    const postId=req.params.id;
    await postModel.findByIdAndDelete(postId);
    res.status(200).json({
            message: "Post Deleted Successfully"
        });
})


module.exports=app;