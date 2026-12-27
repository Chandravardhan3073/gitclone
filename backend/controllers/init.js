const  fs = require("fs").promises;//promises is teh Utility for 
const path = require("path");//current path 






async function initRepo(){
    const repoPath = path.resolve(process.cwd(),".git");//hidden folder 
    const commitsPath = path.join(repoPath,"commits");
    try{
        await fs.mkdir(repoPath,{recursive:true});
        await fs.mkdir(commitsPath, { recursive: true });
        await fs.writeFile(
            path.join(repoPath,"config.json"),
            JSON.stringify({bucket : process.env.S3_BUCKET})
        )
        console.log("Repository initialised")
    }
    catch(err){
        console.log("Errot initialising repository",err);
    }
}
module.exports = {initRepo};