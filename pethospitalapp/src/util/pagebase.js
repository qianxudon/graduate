let HuiyuanPageBase = function (options) {
  let defaultOptions = {
    accountKey: "login.accountInfo",
    loginUrl: "/pages/e/login"
  };
  defaultOptions = Object.assign(defaultOptions, options);
  this.login = function (data) {
    let key = defaultOptions.accountKey;
    uni.setStorageSync(key, data);
    return this;
  };
  this.logout = function () {
    let key = defaultOptions.accountKey;
    uni.removeStorageSync(key);
    return this;
  };
  this.hasLogin = function () {
    let obj = this.getAccountInfo();
    for (var key in obj) {
      return true;
    }
    return false;
  };
  this.getAccountInfo = function () {
    let key = defaultOptions.accountKey;
    return uni.getStorageSync(key) || {};
  };
  this.checkLogin = function () {

    if (!this.hasLogin()) {
      uni.navigateTo({ url: defaultOptions.loginUrl });
      return;
    }
    let page = defaultOptions.page;
    if (page != null) {
        page.accountInfo=this.getAccountInfo()
    }
  }
};

let ShanghuPageBase = function (options) {

  let defaultOptions = {
    accountKey: "login.shanghuInfo",
    loginUrl: "/pages/e/shlogin"
  };
  defaultOptions = Object.assign(defaultOptions, options);
  this.login = function (data) {
    let key = defaultOptions.accountKey;
    uni.setStorageSync(key, data);
    return this;
  };
  this.logout = function () {
    let key = defaultOptions.accountKey;
    uni.removeStorageSync(key);
    return this;
  };
  this.hasLogin = function () {
    let obj = this.getAccountInfo();
    for (var key in obj) {
      return true;
    }
    return false;
  };
  this.getAccountInfo = function () {
    let key = defaultOptions.accountKey;
    return uni.getStorageSync(key) || {};
  };

  this.checkLogin = function () {
    if (!this.hasLogin()) {
      uni.navigateTo({ url: defaultOptions.loginUrl });
      return;
    }

    let page = defaultOptions.page;
    if (page != null) {
      page.accountInfo=this.getAccountInfo();

    }
  }


};


export  {
  HuiyuanPageBase,
  ShanghuPageBase
}
