const fs = require('fs').promises;
const path = require('path');
const {s3,S3_BUCKET} = require('../config/aws-config');


async function pushRepo() {
  const repoPath = path.resolve(process.cwd(),".git");
  const commitsPath = path.join(repoPath,"commits");

  try{
    const commitDirs = await fs.readdir(commitsPath);
    for (const commitDir of  commitDirs){//looping through all the folders  inside commits 
      const commitPath = path.join(commitsPath,commitDir); //path for inside folders in commits folder 
      const files = await fs.readdir(commitPath);//reading the files inside the folders inside the commits outer folder 
      for (const file of files){
        const filePath = path.join(commitPath,file);
        const fileContent = await fs.readFile(filePath);
        const params = {
          Bucket : S3_BUCKET,
          Key: `commits/${commitDir}/${file}`,
          Body : fileContent,
        };
        await s3.upload(params).promise();

      }
    }
    console.log("All commits pushed to S3");


  }catch(err){
    console.error("Error pushing to S3 :",err);
  }
}
module.exports = { pushRepo };
