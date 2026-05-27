export  default {

    chooseImage:function(options){
       return new Promise((resolve,reject)=>{

            uni.chooseImage({
                ...options,
                success: (res) => {
                   resolve(res.tempFilePaths);
                },
                fail: (err) => {
                    console.error('选择图片失败');
                    console.error(err);
                    reject(err)
                }
            });


        });
    }


}