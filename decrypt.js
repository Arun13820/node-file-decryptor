const JsEncrypt = require('nodejs-jsencrypt');
const fs = require('fs');
const { privateKey } = require('./keys');
const CryptoJS = require("crypto-js");
const recursiveFor = require('./utils/recursiveFor');
const encryptedPath = './EncryptedFiles';
const decryptPath = './DecryptedFiles';
const splitter = '%%%%';

const JS_Decrypt = new JsEncrypt.JSEncrypt();
JS_Decrypt.setPrivateKey(privateKey);

async function run() {
    fs.readdir(encryptedPath, async (err, files) => {
        console.log("DIR files ", files)
        await recursiveFor(files, (singleFile, index) => {
            if (singleFile.includes(".csv.txt")) {
                const readFile = fs.readFileSync(`${encryptedPath}/${singleFile}`, { encoding: 'utf-8' });
                const dataArray = readFile.split(splitter);
                const encryptedSecret = dataArray[0];
                const encryptedData = dataArray[1];
                const secret = JS_Decrypt.decrypt(encryptedSecret);
                const bytes = CryptoJS.AES.decrypt(encryptedData, secret);
                const originalText = bytes.toString(CryptoJS.enc.Utf8);
                const originalFileName = singleFile?.replace('.csv.txt', '.csv');
                fs.writeFile(`${decryptPath}/${originalFileName}`, originalText, (err) => {
                    if (err) {
                        console.info(`❌ "${singleFile}" decryption failed.`)
                    }
                    console.info(`✅ "${singleFile}" decrypted to "${originalFileName}".`)
                })
            }

        });
    });

}

run();