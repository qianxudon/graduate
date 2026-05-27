import Vue from 'vue'

/**
 * 验证器
 * @type {{valid(): boolean, rules: {}, errors: {}}}
 */
/*
HTMLElement.prototype.appendHTML = function (html) {
    let divTemp = document.createElement("div"),
        nodes = null
        // 文档片段，一次性append，提高性能
        , fragment = document.createDocumentFragment();
    divTemp.innerHTML = html;
    nodes = divTemp.childNodes;
    for (let i = 0, length = nodes.length; i < length; i += 1) {
        fragment.appendChild(nodes[i].cloneNode(true));
    }
    this.appendChild(fragment);
    // 据说下面这样子世界会更清净
    nodes = null;
    fragment = null;
};*/
/**
 *
 * @constructor
 */
let MyValidator = function(scope, options) {
    let that=this;
    let _init=function(){
        that.methods={
            required: function (data) {

                if (data == null) {
                    return false
                }

                if (parseFloat(data).toString() != "NaN") {
                    return true
                }

                if ((typeof data) == 'object') {
                    if (data.length > 0) {
                        return true
                    } else {
                        return false
                    }
                }

                data = data.replace(/\s+/g, "")

                if (data != '' && data != null && data != undefined) {
                    return true
                }

                return false
            },
            maxlength: function (data, len) {
                if (data.length <= len) {
                    return true
                }
                return false
            },
            minlength: function (data, len) {
                if (data.length >= len) {
                    return true
                }
                return false
            },
            mobile: function (data) {
                let mobile = /^(13[0-9]{9})|(18[0-9]{9})|(14[0-9]{9})|(17[0-9]{9})|(15[0-9]{9})$/;
                return mobile.test(data)
            },
            email: function (data) {
                let email = /^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/
                return email.test(data)
            },
            number: function (data) {
                let number = /^[0-9]+(.[0-9]+)?$/
                return number.test(data)
            },
            /**
             * 整数
             * @param data
             * @returns {boolean}
             */
            digits: function (data) {
                let number = /^[0-9]+$/
                return number.test(data)
            },
            min: function (data, number) {
                if (data >= number) {
                    return true
                }
                return false
            },
            max: function (data, number) {
                if (data <= number) {
                    return true
                }
                return false
            },
            equalTo: function (v, typeVal,data) {
                return v ==data[typeVal];
            },
            /**
             * 身份证
             * @param data
             * @returns {boolean}
             */
            idcardno: function (data) {
                let check = /^[1-9]\d{5}[1-9]\d{3}((0[1-9])|(1[0-2]))((0[1-9])|([1-2][0-9])|(3[0-1]))\d{3}(\d|x|X)$/.test(data);
                return check;
            },
            //正则测试
            regex: function (data, typeVal) {
                if (typeVal == null)
                    return false;
                return typeVal.test(data);
            }
        };
        that.messages={
            required: "请输入必填字段",
                maxlength: "您最多可输入{0}个字符.",
                minlength: "您最少可输入{0}个字符.",
                mobile: "请输入正确的手机号",
                email: "请输入正确的邮箱",
                number: '请输入正确的数字',
                min: '最小值不能小于{0}',
                max: '最大值不能超过{0}',
        }
        that.validateOptions = {
            isShowErrors: true,
            //显示标签
            errorTagName: "view",
            //错误样式
            errorClass: "error",
            //错误提示方式
            errorTipStyle: "Modal"
        };
        if (options != null) {
            Object.assign(that.validateOptions, options);
        }
    }

    this.valid = function (data) {

        if (this.rules == null || this.rules.length == 0)
            return true;
        //设置vue实例
        scope.errors = {};
        for (let key in this.rules) {
            let it = this.rules[key];
            let rule = (it.rule==null? it : it.rule);
            for (let type in rule) {
                //验证一个属性
                this.validate(key, type, data);
            }
        }
        let errorCount = propCount(scope.errors);
        if (errorCount > 0 && this.validateOptions.isShowErrors) {
            console.log("errors=",scope.errors);
            let key = firstKey(scope.errors);
            if (this.validateOptions.errorTipStyle == "Modal")
                   showErrorWithUniModal.call(this,key);
            if (this.validateOptions.errorTipStyle == "Embed")
                    showErrorEmbed.call(this,key);
        }

        return errorCount == 0;
    };
    /**验证**/
    this.validate = function (name, type, data) {

        if (scope.errors == null) {
            scope.errors = {};
            console.log("设置错误");
        }
        //清除错误记录
        if (scope.errors[name] != null && scope.errors[name][type] != null) {
            scope.$delete(scope.errors[name], type);
            let count = propCount(scope.errors[name]);
            if (count == 0)
                scope.$delete(scope.errors, name);
        }
        let it = this.rules[name];
        let rule = it.rule == null ? it : it.rule;
        let val = data[name] || "";
        let typeVal = rule[type];
        let invokeMethod = this.methods[type];
        Object.assign(this.messages, rule.messages);
        if (invokeMethod && !invokeMethod(val, typeVal, data)) {
            if (scope.errors[name] != null)
                Vue.set(scope.errors[name], type, this.messages[type]);

            else {
                Vue.set(scope.errors, name, {});
                Vue.set(scope.errors[name], type, this.messages[type]);
            }

        }
        //console.log("scope.errors=", scope.errors);

    };

    this.addMethod=function(name,callback){
        this.methods[name]=callback;
    };

    /**
     * 设置验证规则
     * @param rules
     * @param options
     */
    this.setRules=function(rules,options){
        this.rules=rules;
        if (options!=null)
            Object.assign(this.validateOptions,options);

    }

    let propCount = function (obj) {
        let count = 0;
        for (let key in obj) {
            if (obj.hasOwnProperty(key)) {
                count++;
            }
        }
        return count;
    };
    let firstKey = function (obj) {

        for (let key in obj) {
            if (obj.hasOwnProperty(key)) {
                return key;
            }
        }
        return null;
    }
    /**
     * 显示错误消息
     * @param key
     */
     let showErrorEmbed = function (key) {


        if (scope == null || key == null)
            return;
        if (scope.errors == null) {
            console.log("请设置errors");
            return;
        }
        if (this.rules[key] == null) {
            console.log("没有找到相关验证规则");
            return;
        }
        let el = this.rules[key].dom;
        if (el == null)
            return;
        if (scope.errors[key] != null) {
            for (let type in scope.errors[key]) {
                let selector = `[name=${key}_${type}]`;
                let errorLabels = el.parentNode.querySelectorAll(selector);
                let tagName = this.validateOptions.errorTagName;
                let errorClass = this.validateOptions.errorClass;
                //存在错误则添加提示
                if (errorLabels.length == 0 && scope.errors[key][type] != null) {
                    let errorCon = `<${tagName} name="${key}_${type}"   class="${errorClass}">${scope.errors[key][type]}</${tagName}>`;
                    el.parentNode.appendHTML(errorCon);
                } else {
                    ///不存在错误 并且有错误提示则移除
                    if (scope.errors[key][type] == null && errorLabels.length > 0) {
                        for (let i = 0; i < errorLabels.length; i++) {
                            el.parentNode.removeChild(errorLabels[i]);
                        }
                    }
                }

            }
        } else {
            let it = this.rules[key];
            for (let type in it.rule) {

                let selector = `[name=${key}_${type}]`;
                let errorLabels = el.parentNode.querySelectorAll(selector);
                for (let i = 0; i < errorLabels.length; i++) {
                    el.parentNode.removeChild(errorLabels[i]);
                }
            }

        }


    };

    //模态提示错误
      let showErrorWithUniModal = function (key) {

        if (scope == null || key == null)
            return;
        if (scope.errors == null) {
            console.log("请设置errors");
            return;
        }
        if (this.rules[key] == null) {
            console.log("没有找到相关验证规则");
            return;
        }
        let e = scope.errors[key];
        if (e == null)
            return;
        let errorTip = "";
        for (let type in e) {
            errorTip = errorTip + e[type];
        }
        console.log("errorTip", errorTip);
        uni.showToast({
            icon: 'none',
            title: errorTip
        });

    };

      _init();
}



Vue.prototype.myValidator = {

    _getInstance:function(options){
       if (Vue.prototype.myValidator.instance==null) {
           Vue.prototype.myValidator.instance = new MyValidator(this, options);
           console.log("创建验证对象");
       }
       return Vue.prototype.myValidator.instance;
    },
    valid(data, options) {
       return  Vue.prototype.myValidator._getInstance(options).valid(data);
    },
    addMethod(name, callback) {
        Vue.prototype.myValidator._getInstance().addMethod(name,callback);
    },
    setRules(rules, options) {

        Vue.prototype.myValidator._getInstance(options).setRules(rules, options);
    }
};


