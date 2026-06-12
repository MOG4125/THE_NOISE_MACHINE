const fs=
require(
"fs"
);

fs.mkdirSync(
"./build",
{
recursive:true
}
);

fs.writeFileSync(
"./build/THE_NOISE_MACHINE.vst3.zip",
"placeholder"
);

console.log(
"done"
);
