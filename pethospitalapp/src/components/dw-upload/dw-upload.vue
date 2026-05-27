<template>
    <view class="upload-wrapper">
         <view class="image-box">
             <view  v-for="(item,index) in uploadedImages " :key="index" class="item">
                 <image :src="hostHead+item"   @tap="tapImg(index)" ></image>
                 <view @tap.stop="removeHandler(index)" class="del-btn">
                     <evan-icons type="remove"  size="18" color="red"></evan-icons>
                 </view>
             </view>

         </view>
        <view class="select-btn" @tap="chooseFile">
            <evan-icons type="plus"  size="28" ></evan-icons>
        </view>
    </view>
</template>

<script>
    import EvanIcons from "../evan-icons/evan-icons";
    import uploadutil from "./uploadutil";
    export default {
        name: "dw-upload",
        components: {EvanIcons},
        data(){
            return {
                //localImages:[],
                uploadedImages:[],
            }
        },
        model:{
            prop:"value",
            event:"change"
        },
        props:{
          actionUrl:{
             type:String,
             default:"/admin/upload"
          },
          hostHead:{
              type:String,
              default:"http://localhost:8083/campmall"
          },
          count:{
             type:Number,
             default:3,
          },
          type:{
              type:String,
              default:"image"
          },
          sourceType:{
              type:Array,
              default:function () {
                 return ['album','camera'];
              }
          },
          value:{
            type:String,
            default:""
          },
          extension:{
                type:Array,
                default:function () {
                    return [];
                }
            }

        },
        methods:{
          async chooseFile(){
             let res=await uploadutil.chooseImage({
                 count:this.count,
                 type:this.type,
                 sourceType:this.sourceType
             });
             if (this.uploadedImages.length>=this.count){
                 wx.showToast({title:'不能再上传了'});
                 return ;
             }
             // this.localImages=this.localImages.concat(res);
             // console.log("localImage=",this.localImages);
              uni.uploadFile({
                  url: this.hostHead+this.actionUrl,
                  // files: res,
                  filePath:res[0],
                  name: 'file',
                  success: (res2) => {
                     console.log(res2.data);
                     let r1=JSON.parse(res2.data);
                     this.uploadedImages=this.uploadedImages.concat(r1.data.map(c=>c.relativeUrl));
                     let urls=this.uploadedImages.join("$;");
                     this.$emit("change", urls);
                  }
              });
             console.log("res=",res);
          },
           tapImg(index){
               uni.previewImage({
                   urls: this.uploadedImages.map(c=>this.hostHead+c),
                   current: index
               })
           },
           removeHandler(index){
               console.log("index=",index);
               //this.localImages.splice(index, 1);
               this.uploadedImages.splice(index, 1);
               let urls=this.uploadedImages.join("$;");
               this.$emit("change", urls);

           }
        },
        watch:{
           value(newVal) {
               console.log("newValu=",newVal);
               if (newVal==null||newVal=="")
                   return;
               this.uploadedImages=newVal.split("$;");

           }
        }
    }
</script>

<style scoped>

    .upload-wrapper{
         display: flex;
        flex-wrap: wrap;
    }
    .upload-wrapper .image-box{
        display: flex;
        flex-wrap: wrap;
    }
    .upload-wrapper .image-box .item{
        width: 106px;
        height: 106px;
        border-radius: 0px;
        display: inline-block;
        overflow: hidden;
        position: relative;
        margin-bottom: 10px;
        margin-right:5px ;
    }
    .upload-wrapper .image-box .item image{
        width: 100%;
        height: 100%;
    }

    .upload-wrapper .image-box .item .del-btn{
        position: absolute;
        z-index: 3;
        right: -2px;
        top: -8px;
        font-size: 19px;
        color: #F56C6C;
    }
    .upload-wrapper .select-btn{
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        border: 1px solid #E9E9E9;
        color: #333333;
        width: 106px;
        height: 106px;
        margin-bottom: 10px;
    }



</style>