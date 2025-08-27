const express=require("express");
const app=express();
const cors=require("cors");
app.use(cors());
app.use(express.json());

app.get("/result",function(req,res){
    const e=parseInt(req.query.e);
    const s=parseInt(req.query.m);
    const m=parseInt(req.query.s);

    const total=e+m+s;
    const percentage=(total/300)*100;

    if(percentage>=33){
        res.send("pass");
    }else{
        res.send("fail");
    }
});

app.listen(4000);