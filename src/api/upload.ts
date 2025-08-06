import http from '@/config/baseRequset'

// 删除文件
export const addRole = (data: any) => http.post('/role', data).then(res => res.data)
export const uploadFiles = (data: any) => {
    return http.post('/upload/albumMany', data, { 'Content-Type': 'multipart/form-data' }).then(res => res.data)
}
// // 删除文件
// export const deleteFile = fileInfo => {
//     return request({
//         url: '/file/deleteFile',
//         method: 'post',
//         params: {
//             fileInfo: fileInfo
//         }
//     });
// };