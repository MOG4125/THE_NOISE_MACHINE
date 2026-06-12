const express=
require("express");

const exec=
require("child_process")
.exec;

const app=
express();

app.use(
express.static(".")
);

app.post(
"/build",
(req,res)=>{

exec(
"node build-plugin.js",

()=>{

res.download(
"./build/THE_NOISE_MACHINE.vst3.zip"
);

});

});

app.listen(
10000
);
