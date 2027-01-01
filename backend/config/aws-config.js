const AWS = require('aws-sdk');
AWS.config.update({region:"ap-south-1"});//target audience

const s3 = new AWS.S3();
const S3_BUCKET = "amzn-s3-sample-bucket369";


module.exports = {s3,S3_BUCKET};
