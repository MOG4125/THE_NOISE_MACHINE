const fs=
require(
"fs"
);

const archiver=
require(
"archiver"
);

fs.mkdirSync(
"./output",
{
recursive:true
}
);

const stream=

fs.createWriteStream(

"./output/THE_NOISE_MACHINE.zip"

);

const zip=

archiver(
"zip"
);

zip.pipe(
stream
);

zip.append(

`
THE NOISE MACHINE

PLACE:

THE_NOISE_MACHINE.pd

metal_background.png

logo.png

grille.png

scratches.png

IN THIS ZIP

`,

{
name:
"README.txt"
}

);

zip.finalize();
