const express=
require(
"express"
);

const fs=
require(
"fs"
);

const path=
require(
"path"
);

const child=
require(
"child_process"
);

const app=
express();

app.use(
express.static(
"."
)
);

app.post(
"/build",

(req,res)=>{

child.execSync(

"node build-plugin.js"

);

res.download(

"./output/THE_NOISE_MACHINE.zip"

);

}

);

app.listen(

10000

); 
