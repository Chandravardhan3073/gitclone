const fs = require("fs").promises;
const path = require("path");


async function addRepo(filePath) {
    const repoPath = path.resolve(process.cwd(),".git"); // (path, file Name)
    const stagingPath = path.join(repoPath,"staging");
    try{
        await fs.mkdir(stagingPath, {recursive: true});
        const fileName = path.basename(filePath) //read the file name  from the user given path 
        await fs.copyFile(filePath,path.join(stagingPath,fileName));
        console.log(`File ${fileName} added to the staging area`)

    }catch(err){
        console.log("Error adding file: ",err);

    }
}
module.exports = {addRepo};