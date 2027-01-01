const fs = require("fs").promises;
const path = require("path");
const { v4: uuidv4 } = require("uuid");

async function commitRepo(message) {
  const repoPath = path.resolve(process.cwd(), ".git");
  const stagedPath = path.resolve(repoPath, "staging");
  const commitPath = path.join(repoPath, "commits");
  
  try {
    const commitID = uuidv4();
    const commitDir = path.join(commitPath, commitID); ///path for folder with name commitID inside commits 
    await fs.mkdir(commitDir, { recursive: true });//folder create 

    const files = await fs.readdir(stagedPath); //reading the files in the staging area just the names  of files inside 
    for (const file of files) { // copied from the  stagedPath to commit folders 
      await fs.copyFile(
        path.join(stagedPath, file),
        path.join(commitDir, file),
      );
    }
    //we are copying the files of staged  into the commits not directories 
    

    await fs.writeFile(//file 
      path.join(commitDir, "commit.json"),
      JSON.stringify({ message, date: new Date().toISOString() })
    );
    console.log(`Commit ${commitID} created with message :${message}`);
  } catch (err) {
    console.error("Error commiting files:", err);
    return ;

  }
 
}
module.exports = { commitRepo };
