const fs = require('fs');
const path = require('path');
const AWS = require('aws-sdk');

const useS3 = !!(process.env.AWS_S3_BUCKET && process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY);

let s3;
if(useS3){
  s3 = new AWS.S3({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    region: process.env.AWS_REGION
  });
}

async function uploadFileLocal(file) {
  // file is multer file object; already stored in uploads/; just return path
  return { url: `/uploads/${file.filename}`, key: file.filename };
}

async function uploadFileS3(file) {
  const body = fs.createReadStream(file.path);
  const key = `${Date.now()}-${file.originalname}`;
  const params = { Bucket: process.env.AWS_S3_BUCKET, Key: key, Body: body, ContentType: file.mimetype };
  await s3.upload(params).promise();
  return { url: `https://${process.env.AWS_S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}`, key };
}

async function upload(file) {
  if(useS3) return uploadFileS3(file);
  return uploadFileLocal(file);
}

module.exports = { upload, useS3 };
