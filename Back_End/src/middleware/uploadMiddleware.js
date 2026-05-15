const multer = require('multer');

const cloudinary =
    require('../config/cloudinary');

const {

    CloudinaryStorage

} = require(
    'multer-storage-cloudinary'
);

/* =========================================
   CLOUDINARY STORAGE
========================================= */

const storage =
    new CloudinaryStorage({

        cloudinary,

        params: {

            folder:
                'nexusone',

            allowed_formats: [

                'jpg',
                'jpeg',
                'png',
                'pdf'
            ]
        }
    });

/* =========================================
   MULTER
========================================= */

const upload = multer({

    storage
});

module.exports = upload;