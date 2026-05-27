<script>


    export default {
        globalData: {
            hostHead: 'http://localhost:8083/pethospitalpro',
            shopcartName: "shopcart",
        },

        onLaunch: function () {
            console.log('App Launch')
        },
        onShow: function () {
            console.log('App Show')
        },
        onHide: function () {
            console.log('App Hide')
        },
        methods: {
            getCartName() {
                return this.globalData.shopcartName;
            },
            getHostHead(){
                return this.globalData.hostHead;
            }
        }
    }
</script>

<style lang="scss">
    @import "./static/css/csite.css";
    @import "./static/css/uni.css";

    //@import "~uview-ui/index.scss";

</style>
