import {
    Controller,
    Post,
    UseInterceptors,
    UploadedFile,
    // Body
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import * as path from 'path';

// โฟลเดอร์ที่ใช้เก็บไฟล์
const UPLOAD_DESTINATION = './uploads/product-image';

@Controller('upload') // Base Path: /api/upload
export class UploadController {

    @Post('product-image') // Full Path: /api/upload/product-image
    @UseInterceptors(
        FileInterceptor('image', { // 'image' กับ formData.append ใน Frontend
            storage: diskStorage({
                // กำหนดปลายทางการบันทึกไฟล์
                destination: UPLOAD_DESTINATION,
                // กำหนดชื่อไฟล์
                filename: (req, file, cb) => {
                    // สร้างชื่อไฟล์ที่ไม่ซ้ำกัน
                    const filename: string = path.parse(file.originalname).name.replace(/\s/g, '') + '-' + Date.now();
                    const extension: string = path.parse(file.originalname).ext;
                    cb(null, `${filename}${extension}`);
                },
            }),
            limits: {
                fileSize: 5 * 1024 * 1024, // 5MB limit
            },
        }),
    )
    // ใช้ 'any' เพื่อแก้ปัญหา Type Error ของ 'file.path'
    uploadProductImage(@UploadedFile() file: any) {
        if (!file) {
            throw new Error('Please select an image file.'); // โยน Exception หากไม่มีไฟล์
        }

        const imagePath = file.path.replace(/\\/g, '/');

        // คืนค่า Path ที่จะนำไปเก็บใน MongoDB และใช้แสดงผลใน Frontend
        return {
            message: 'Image uploaded successfully',
            imagePath: imagePath
        };
    }
}
