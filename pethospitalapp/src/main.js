import Vue from 'vue'
import App from './App'
import myValidate from "./components/myvalidator/myValidator";
//Vue.use(myValidate)
//import {uniIcons} from '@dcloudio/uni-ui'
//Vue.use(uniIcons)
//Vue.component("uniIcons",uniIcons);
Vue.config.productionTip = false

App.mpType = 'app'

const app = new Vue({
  ...App
})
app.$mount()
