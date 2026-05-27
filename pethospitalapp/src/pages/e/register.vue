<template>
    <view >

        <uni-section title="用注册" type="line"></uni-section>
        <view class="wrap">
            <uni-forms-item label="账号" name="accountname"   >
                <uni-easyinput   v-model="huiyuan.accountname"  placeholder="请输入账号" />
            </uni-forms-item>
            <uni-forms-item label="密码"   required name="password">
                <uni-easyinput  v-model="huiyuan.password" type="password" placeholder="请输入密码" />
            </uni-forms-item>
            <uni-forms-item label="确认密码" required name="password2">
                <uni-easyinput type="password" v-model="huiyuan.password2"   placeholder="请输入确认密码" />
            </uni-forms-item>
            <uni-forms-item label="姓名" required name="name">
                <uni-easyinput  v-model="huiyuan.name" placeholder="请输入姓名"  />
            </uni-forms-item>

            <uni-forms-item label="身份证号" required name="idcardno">
                <uni-easyinput  v-model="huiyuan.idcardno" placeholder="请输入身份证号"  />
            </uni-forms-item>
        </view>
        <view>
            <button @click="registerHandler"  class="c-btn" form-type="submit">提交</button>

        </view>
        <view class="tab-bar">
            <view class="title">
                <navigator open-type="switchTab" url="/pages/e/index">首页</navigator>
            </view>
        </view>
    </view>

</template>

<script>
    import drapper from "../../util/drapper";

    export default {
        name: "register",
        data(){
            return {
                huiyuan:{
                    accountname:'',
                    password:''
                },
                rules:{
                    accountname:{required:true,messages:{required:'请输入账号'}},
                    password:{required:true, messages:{required:'请输入密码'}},
                    password2:{required:true,equalTo:'password', messages:{required:'请输入确定密码',equalTo:'两次密码不一致'}},
                    name:{required:true, messages:{required:'请输入姓名'}},
                    idcardno:{required:true,idcardno:true, messages:{required:'请输入身份证号',idcardno:'请输入正确的身份证号'}}
                }
            }
        },
        methods:{
            async registerHandler(e){
                const  validRes=this.myValidator.valid(this.huiyuan);
                console.log("valRes",validRes);
                if (!validRes)
                    return ;
                console.log(e);

                let res = await drapper.myRequest({
                    url: "/admin/huiyuan/register",
                    data: this.huiyuan,
                    method: 'POST'
                });
                //注册成功
                if (res.stateCode <0) {
                    uni.showToast({
                        title:"账户已经存在"
                    });
                    return;
                } //end if

                uni.showToast({
                    title: "账户注册成功",
                    mask: true,
                    icon: "success",
                });
                uni.navigateTo({
                    url:"/pages/e/login",
                });


            }
        },
        created() {
            this.myValidator.setRules(this.rules);
        }
    }
</script>

<style scoped>
    page{
        height: 100%;
        background-color: #fff;
    }

    .wrap {
        height: 100%;

        padding:8px 20px;
        box-sizing: border-box;
        background-color: #fff;
    }



</style>