(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["common/vendor"],{

/***/ 1:
/*!************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js ***!
  \************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(global) {

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createApp = createApp;
exports.createComponent = createComponent;
exports.createPage = createPage;
exports.createPlugin = createPlugin;
exports.createSubpackageApp = createSubpackageApp;
exports.default = void 0;

var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 3));

var _uniI18n = __webpack_require__(/*! @dcloudio/uni-i18n */ 4);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) { symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); } keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(Object(source), true).forEach(function (key) { _defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _iterableToArrayLimit(arr, i) { var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"]; if (_i == null) return; var _arr = []; var _n = true; var _d = false; var _s, _e; try { for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }

function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }

function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

var realAtob;
var b64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
var b64re = /^(?:[A-Za-z\d+/]{4})*?(?:[A-Za-z\d+/]{2}(?:==)?|[A-Za-z\d+/]{3}=?)?$/;

if (typeof atob !== 'function') {
  realAtob = function realAtob(str) {
    str = String(str).replace(/[\t\n\f\r ]+/g, '');

    if (!b64re.test(str)) {
      throw new Error("Failed to execute 'atob' on 'Window': The string to be decoded is not correctly encoded.");
    } // Adding the padding if missing, for semplicity


    str += '=='.slice(2 - (str.length & 3));
    var bitmap;
    var result = '';
    var r1;
    var r2;
    var i = 0;

    for (; i < str.length;) {
      bitmap = b64.indexOf(str.charAt(i++)) << 18 | b64.indexOf(str.charAt(i++)) << 12 | (r1 = b64.indexOf(str.charAt(i++))) << 6 | (r2 = b64.indexOf(str.charAt(i++)));
      result += r1 === 64 ? String.fromCharCode(bitmap >> 16 & 255) : r2 === 64 ? String.fromCharCode(bitmap >> 16 & 255, bitmap >> 8 & 255) : String.fromCharCode(bitmap >> 16 & 255, bitmap >> 8 & 255, bitmap & 255);
    }

    return result;
  };
} else {
  // 注意atob只能在全局对象上调用，例如：`const Base64 = {atob};Base64.atob('xxxx')`是错误的用法
  realAtob = atob;
}

function b64DecodeUnicode(str) {
  return decodeURIComponent(realAtob(str).split('').map(function (c) {
    return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
  }).join(''));
}

function getCurrentUserInfo() {
  var token = wx.getStorageSync('uni_id_token') || '';
  var tokenArr = token.split('.');

  if (!token || tokenArr.length !== 3) {
    return {
      uid: null,
      role: [],
      permission: [],
      tokenExpired: 0
    };
  }

  var userInfo;

  try {
    userInfo = JSON.parse(b64DecodeUnicode(tokenArr[1]));
  } catch (error) {
    throw new Error('获取当前用户信息出错，详细错误信息为：' + error.message);
  }

  userInfo.tokenExpired = userInfo.exp * 1000;
  delete userInfo.exp;
  delete userInfo.iat;
  return userInfo;
}

function uniIdMixin(Vue) {
  Vue.prototype.uniIDHasRole = function (roleId) {
    var _getCurrentUserInfo = getCurrentUserInfo(),
        role = _getCurrentUserInfo.role;

    return role.indexOf(roleId) > -1;
  };

  Vue.prototype.uniIDHasPermission = function (permissionId) {
    var _getCurrentUserInfo2 = getCurrentUserInfo(),
        permission = _getCurrentUserInfo2.permission;

    return this.uniIDHasRole('admin') || permission.indexOf(permissionId) > -1;
  };

  Vue.prototype.uniIDTokenValid = function () {
    var _getCurrentUserInfo3 = getCurrentUserInfo(),
        tokenExpired = _getCurrentUserInfo3.tokenExpired;

    return tokenExpired > Date.now();
  };
}

var _toString = Object.prototype.toString;
var hasOwnProperty = Object.prototype.hasOwnProperty;

function isFn(fn) {
  return typeof fn === 'function';
}

function isStr(str) {
  return typeof str === 'string';
}

function isPlainObject(obj) {
  return _toString.call(obj) === '[object Object]';
}

function hasOwn(obj, key) {
  return hasOwnProperty.call(obj, key);
}

function noop() {}
/**
 * Create a cached version of a pure function.
 */


function cached(fn) {
  var cache = Object.create(null);
  return function cachedFn(str) {
    var hit = cache[str];
    return hit || (cache[str] = fn(str));
  };
}
/**
 * Camelize a hyphen-delimited string.
 */


var camelizeRE = /-(\w)/g;
var camelize = cached(function (str) {
  return str.replace(camelizeRE, function (_, c) {
    return c ? c.toUpperCase() : '';
  });
});
var HOOKS = ['invoke', 'success', 'fail', 'complete', 'returnValue'];
var globalInterceptors = {};
var scopedInterceptors = {};

function mergeHook(parentVal, childVal) {
  var res = childVal ? parentVal ? parentVal.concat(childVal) : Array.isArray(childVal) ? childVal : [childVal] : parentVal;
  return res ? dedupeHooks(res) : res;
}

function dedupeHooks(hooks) {
  var res = [];

  for (var i = 0; i < hooks.length; i++) {
    if (res.indexOf(hooks[i]) === -1) {
      res.push(hooks[i]);
    }
  }

  return res;
}

function removeHook(hooks, hook) {
  var index = hooks.indexOf(hook);

  if (index !== -1) {
    hooks.splice(index, 1);
  }
}

function mergeInterceptorHook(interceptor, option) {
  Object.keys(option).forEach(function (hook) {
    if (HOOKS.indexOf(hook) !== -1 && isFn(option[hook])) {
      interceptor[hook] = mergeHook(interceptor[hook], option[hook]);
    }
  });
}

function removeInterceptorHook(interceptor, option) {
  if (!interceptor || !option) {
    return;
  }

  Object.keys(option).forEach(function (hook) {
    if (HOOKS.indexOf(hook) !== -1 && isFn(option[hook])) {
      removeHook(interceptor[hook], option[hook]);
    }
  });
}

function addInterceptor(method, option) {
  if (typeof method === 'string' && isPlainObject(option)) {
    mergeInterceptorHook(scopedInterceptors[method] || (scopedInterceptors[method] = {}), option);
  } else if (isPlainObject(method)) {
    mergeInterceptorHook(globalInterceptors, method);
  }
}

function removeInterceptor(method, option) {
  if (typeof method === 'string') {
    if (isPlainObject(option)) {
      removeInterceptorHook(scopedInterceptors[method], option);
    } else {
      delete scopedInterceptors[method];
    }
  } else if (isPlainObject(method)) {
    removeInterceptorHook(globalInterceptors, method);
  }
}

function wrapperHook(hook) {
  return function (data) {
    return hook(data) || data;
  };
}

function isPromise(obj) {
  return !!obj && (_typeof(obj) === 'object' || typeof obj === 'function') && typeof obj.then === 'function';
}

function queue(hooks, data) {
  var promise = false;

  for (var i = 0; i < hooks.length; i++) {
    var hook = hooks[i];

    if (promise) {
      promise = Promise.resolve(wrapperHook(hook));
    } else {
      var res = hook(data);

      if (isPromise(res)) {
        promise = Promise.resolve(res);
      }

      if (res === false) {
        return {
          then: function then() {}
        };
      }
    }
  }

  return promise || {
    then: function then(callback) {
      return callback(data);
    }
  };
}

function wrapperOptions(interceptor) {
  var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  ['success', 'fail', 'complete'].forEach(function (name) {
    if (Array.isArray(interceptor[name])) {
      var oldCallback = options[name];

      options[name] = function callbackInterceptor(res) {
        queue(interceptor[name], res).then(function (res) {
          /* eslint-disable no-mixed-operators */
          return isFn(oldCallback) && oldCallback(res) || res;
        });
      };
    }
  });
  return options;
}

function wrapperReturnValue(method, returnValue) {
  var returnValueHooks = [];

  if (Array.isArray(globalInterceptors.returnValue)) {
    returnValueHooks.push.apply(returnValueHooks, _toConsumableArray(globalInterceptors.returnValue));
  }

  var interceptor = scopedInterceptors[method];

  if (interceptor && Array.isArray(interceptor.returnValue)) {
    returnValueHooks.push.apply(returnValueHooks, _toConsumableArray(interceptor.returnValue));
  }

  returnValueHooks.forEach(function (hook) {
    returnValue = hook(returnValue) || returnValue;
  });
  return returnValue;
}

function getApiInterceptorHooks(method) {
  var interceptor = Object.create(null);
  Object.keys(globalInterceptors).forEach(function (hook) {
    if (hook !== 'returnValue') {
      interceptor[hook] = globalInterceptors[hook].slice();
    }
  });
  var scopedInterceptor = scopedInterceptors[method];

  if (scopedInterceptor) {
    Object.keys(scopedInterceptor).forEach(function (hook) {
      if (hook !== 'returnValue') {
        interceptor[hook] = (interceptor[hook] || []).concat(scopedInterceptor[hook]);
      }
    });
  }

  return interceptor;
}

function invokeApi(method, api, options) {
  for (var _len = arguments.length, params = new Array(_len > 3 ? _len - 3 : 0), _key = 3; _key < _len; _key++) {
    params[_key - 3] = arguments[_key];
  }

  var interceptor = getApiInterceptorHooks(method);

  if (interceptor && Object.keys(interceptor).length) {
    if (Array.isArray(interceptor.invoke)) {
      var res = queue(interceptor.invoke, options);
      return res.then(function (options) {
        return api.apply(void 0, [wrapperOptions(interceptor, options)].concat(params));
      });
    } else {
      return api.apply(void 0, [wrapperOptions(interceptor, options)].concat(params));
    }
  }

  return api.apply(void 0, [options].concat(params));
}

var promiseInterceptor = {
  returnValue: function returnValue(res) {
    if (!isPromise(res)) {
      return res;
    }

    return new Promise(function (resolve, reject) {
      res.then(function (res) {
        if (res[0]) {
          reject(res[0]);
        } else {
          resolve(res[1]);
        }
      });
    });
  }
};
var SYNC_API_RE = /^\$|Window$|WindowStyle$|sendNativeEvent|restoreGlobal|getCurrentSubNVue|getMenuButtonBoundingClientRect|^report|interceptors|Interceptor$|getSubNVueById|requireNativePlugin|upx2px|hideKeyboard|canIUse|^create|Sync$|Manager$|base64ToArrayBuffer|arrayBufferToBase64|getLocale|setLocale/;
var CONTEXT_API_RE = /^create|Manager$/; // Context例外情况

var CONTEXT_API_RE_EXC = ['createBLEConnection']; // 同步例外情况

var ASYNC_API = ['createBLEConnection'];
var CALLBACK_API_RE = /^on|^off/;

function isContextApi(name) {
  return CONTEXT_API_RE.test(name) && CONTEXT_API_RE_EXC.indexOf(name) === -1;
}

function isSyncApi(name) {
  return SYNC_API_RE.test(name) && ASYNC_API.indexOf(name) === -1;
}

function isCallbackApi(name) {
  return CALLBACK_API_RE.test(name) && name !== 'onPush';
}

function handlePromise(promise) {
  return promise.then(function (data) {
    return [null, data];
  }).catch(function (err) {
    return [err];
  });
}

function shouldPromise(name) {
  if (isContextApi(name) || isSyncApi(name) || isCallbackApi(name)) {
    return false;
  }

  return true;
}
/* eslint-disable no-extend-native */


if (!Promise.prototype.finally) {
  Promise.prototype.finally = function (callback) {
    var promise = this.constructor;
    return this.then(function (value) {
      return promise.resolve(callback()).then(function () {
        return value;
      });
    }, function (reason) {
      return promise.resolve(callback()).then(function () {
        throw reason;
      });
    });
  };
}

function promisify(name, api) {
  if (!shouldPromise(name)) {
    return api;
  }

  return function promiseApi() {
    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    for (var _len2 = arguments.length, params = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
      params[_key2 - 1] = arguments[_key2];
    }

    if (isFn(options.success) || isFn(options.fail) || isFn(options.complete)) {
      return wrapperReturnValue(name, invokeApi.apply(void 0, [name, api, options].concat(params)));
    }

    return wrapperReturnValue(name, handlePromise(new Promise(function (resolve, reject) {
      invokeApi.apply(void 0, [name, api, Object.assign({}, options, {
        success: resolve,
        fail: reject
      })].concat(params));
    })));
  };
}

var EPS = 1e-4;
var BASE_DEVICE_WIDTH = 750;
var isIOS = false;
var deviceWidth = 0;
var deviceDPR = 0;

function checkDeviceWidth() {
  var _wx$getSystemInfoSync = wx.getSystemInfoSync(),
      platform = _wx$getSystemInfoSync.platform,
      pixelRatio = _wx$getSystemInfoSync.pixelRatio,
      windowWidth = _wx$getSystemInfoSync.windowWidth; // uni=>wx runtime 编译目标是 uni 对象，内部不允许直接使用 uni


  deviceWidth = windowWidth;
  deviceDPR = pixelRatio;
  isIOS = platform === 'ios';
}

function upx2px(number, newDeviceWidth) {
  if (deviceWidth === 0) {
    checkDeviceWidth();
  }

  number = Number(number);

  if (number === 0) {
    return 0;
  }

  var result = number / BASE_DEVICE_WIDTH * (newDeviceWidth || deviceWidth);

  if (result < 0) {
    result = -result;
  }

  result = Math.floor(result + EPS);

  if (result === 0) {
    if (deviceDPR === 1 || !isIOS) {
      result = 1;
    } else {
      result = 0.5;
    }
  }

  return number < 0 ? -result : result;
}

function getLocale() {
  // 优先使用 $locale
  var app = getApp({
    allowDefault: true
  });

  if (app && app.$vm) {
    return app.$vm.$locale;
  }

  return wx.getSystemInfoSync().language || 'zh-Hans';
}

function setLocale(locale) {
  var app = getApp();

  if (!app) {
    return false;
  }

  var oldLocale = app.$vm.$locale;

  if (oldLocale !== locale) {
    app.$vm.$locale = locale;
    onLocaleChangeCallbacks.forEach(function (fn) {
      return fn({
        locale: locale
      });
    });
    return true;
  }

  return false;
}

var onLocaleChangeCallbacks = [];

function onLocaleChange(fn) {
  if (onLocaleChangeCallbacks.indexOf(fn) === -1) {
    onLocaleChangeCallbacks.push(fn);
  }
}

if (typeof global !== 'undefined') {
  global.getLocale = getLocale;
}

var interceptors = {
  promiseInterceptor: promiseInterceptor
};
var baseApi = /*#__PURE__*/Object.freeze({
  __proto__: null,
  upx2px: upx2px,
  getLocale: getLocale,
  setLocale: setLocale,
  onLocaleChange: onLocaleChange,
  addInterceptor: addInterceptor,
  removeInterceptor: removeInterceptor,
  interceptors: interceptors
});

function findExistsPageIndex(url) {
  var pages = getCurrentPages();
  var len = pages.length;

  while (len--) {
    var page = pages[len];

    if (page.$page && page.$page.fullPath === url) {
      return len;
    }
  }

  return -1;
}

var redirectTo = {
  name: function name(fromArgs) {
    if (fromArgs.exists === 'back' && fromArgs.delta) {
      return 'navigateBack';
    }

    return 'redirectTo';
  },
  args: function args(fromArgs) {
    if (fromArgs.exists === 'back' && fromArgs.url) {
      var existsPageIndex = findExistsPageIndex(fromArgs.url);

      if (existsPageIndex !== -1) {
        var delta = getCurrentPages().length - 1 - existsPageIndex;

        if (delta > 0) {
          fromArgs.delta = delta;
        }
      }
    }
  }
};
var previewImage = {
  args: function args(fromArgs) {
    var currentIndex = parseInt(fromArgs.current);

    if (isNaN(currentIndex)) {
      return;
    }

    var urls = fromArgs.urls;

    if (!Array.isArray(urls)) {
      return;
    }

    var len = urls.length;

    if (!len) {
      return;
    }

    if (currentIndex < 0) {
      currentIndex = 0;
    } else if (currentIndex >= len) {
      currentIndex = len - 1;
    }

    if (currentIndex > 0) {
      fromArgs.current = urls[currentIndex];
      fromArgs.urls = urls.filter(function (item, index) {
        return index < currentIndex ? item !== urls[currentIndex] : true;
      });
    } else {
      fromArgs.current = urls[0];
    }

    return {
      indicator: false,
      loop: false
    };
  }
};
var UUID_KEY = '__DC_STAT_UUID';
var deviceId;

function addUuid(result) {
  deviceId = deviceId || wx.getStorageSync(UUID_KEY);

  if (!deviceId) {
    deviceId = Date.now() + '' + Math.floor(Math.random() * 1e7);
    wx.setStorage({
      key: UUID_KEY,
      data: deviceId
    });
  }

  result.deviceId = deviceId;
}

function addSafeAreaInsets(result) {
  if (result.safeArea) {
    var safeArea = result.safeArea;
    result.safeAreaInsets = {
      top: safeArea.top,
      left: safeArea.left,
      right: result.windowWidth - safeArea.right,
      bottom: result.windowHeight - safeArea.bottom
    };
  }
}

var getSystemInfo = {
  returnValue: function returnValue(result) {
    addUuid(result);
    addSafeAreaInsets(result);
  }
}; // import navigateTo from 'uni-helpers/navigate-to'

var protocols = {
  redirectTo: redirectTo,
  // navigateTo,  // 由于在微信开发者工具的页面参数，会显示__id__参数，因此暂时关闭mp-weixin对于navigateTo的AOP
  previewImage: previewImage,
  getSystemInfo: getSystemInfo,
  getSystemInfoSync: getSystemInfo
};
var todos = ['vibrate', 'preloadPage', 'unPreloadPage', 'loadSubPackage'];
var canIUses = [];
var CALLBACKS = ['success', 'fail', 'cancel', 'complete'];

function processCallback(methodName, method, returnValue) {
  return function (res) {
    return method(processReturnValue(methodName, res, returnValue));
  };
}

function processArgs(methodName, fromArgs) {
  var argsOption = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
  var returnValue = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : {};
  var keepFromArgs = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : false;

  if (isPlainObject(fromArgs)) {
    // 一般 api 的参数解析
    var toArgs = keepFromArgs === true ? fromArgs : {}; // returnValue 为 false 时，说明是格式化返回值，直接在返回值对象上修改赋值

    if (isFn(argsOption)) {
      argsOption = argsOption(fromArgs, toArgs) || {};
    }

    for (var key in fromArgs) {
      if (hasOwn(argsOption, key)) {
        var keyOption = argsOption[key];

        if (isFn(keyOption)) {
          keyOption = keyOption(fromArgs[key], fromArgs, toArgs);
        }

        if (!keyOption) {
          // 不支持的参数
          console.warn("The '".concat(methodName, "' method of platform '\u5FAE\u4FE1\u5C0F\u7A0B\u5E8F' does not support option '").concat(key, "'"));
        } else if (isStr(keyOption)) {
          // 重写参数 key
          toArgs[keyOption] = fromArgs[key];
        } else if (isPlainObject(keyOption)) {
          // {name:newName,value:value}可重新指定参数 key:value
          toArgs[keyOption.name ? keyOption.name : key] = keyOption.value;
        }
      } else if (CALLBACKS.indexOf(key) !== -1) {
        if (isFn(fromArgs[key])) {
          toArgs[key] = processCallback(methodName, fromArgs[key], returnValue);
        }
      } else {
        if (!keepFromArgs) {
          toArgs[key] = fromArgs[key];
        }
      }
    }

    return toArgs;
  } else if (isFn(fromArgs)) {
    fromArgs = processCallback(methodName, fromArgs, returnValue);
  }

  return fromArgs;
}

function processReturnValue(methodName, res, returnValue) {
  var keepReturnValue = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;

  if (isFn(protocols.returnValue)) {
    // 处理通用 returnValue
    res = protocols.returnValue(methodName, res);
  }

  return processArgs(methodName, res, returnValue, {}, keepReturnValue);
}

function wrapper(methodName, method) {
  if (hasOwn(protocols, methodName)) {
    var protocol = protocols[methodName];

    if (!protocol) {
      // 暂不支持的 api
      return function () {
        console.error("Platform '\u5FAE\u4FE1\u5C0F\u7A0B\u5E8F' does not support '".concat(methodName, "'."));
      };
    }

    return function (arg1, arg2) {
      // 目前 api 最多两个参数
      var options = protocol;

      if (isFn(protocol)) {
        options = protocol(arg1);
      }

      arg1 = processArgs(methodName, arg1, options.args, options.returnValue);
      var args = [arg1];

      if (typeof arg2 !== 'undefined') {
        args.push(arg2);
      }

      if (isFn(options.name)) {
        methodName = options.name(arg1);
      } else if (isStr(options.name)) {
        methodName = options.name;
      }

      var returnValue = wx[methodName].apply(wx, args);

      if (isSyncApi(methodName)) {
        // 同步 api
        return processReturnValue(methodName, returnValue, options.returnValue, isContextApi(methodName));
      }

      return returnValue;
    };
  }

  return method;
}

var todoApis = Object.create(null);
var TODOS = ['onTabBarMidButtonTap', 'subscribePush', 'unsubscribePush', 'onPush', 'offPush', 'share'];

function createTodoApi(name) {
  return function todoApi(_ref) {
    var fail = _ref.fail,
        complete = _ref.complete;
    var res = {
      errMsg: "".concat(name, ":fail method '").concat(name, "' not supported")
    };
    isFn(fail) && fail(res);
    isFn(complete) && complete(res);
  };
}

TODOS.forEach(function (name) {
  todoApis[name] = createTodoApi(name);
});
var providers = {
  oauth: ['weixin'],
  share: ['weixin'],
  payment: ['wxpay'],
  push: ['weixin']
};

function getProvider(_ref2) {
  var service = _ref2.service,
      success = _ref2.success,
      fail = _ref2.fail,
      complete = _ref2.complete;
  var res = false;

  if (providers[service]) {
    res = {
      errMsg: 'getProvider:ok',
      service: service,
      provider: providers[service]
    };
    isFn(success) && success(res);
  } else {
    res = {
      errMsg: 'getProvider:fail service not found'
    };
    isFn(fail) && fail(res);
  }

  isFn(complete) && complete(res);
}

var extraApi = /*#__PURE__*/Object.freeze({
  __proto__: null,
  getProvider: getProvider
});

var getEmitter = function () {
  var Emitter;
  return function getUniEmitter() {
    if (!Emitter) {
      Emitter = new _vue.default();
    }

    return Emitter;
  };
}();

function apply(ctx, method, args) {
  return ctx[method].apply(ctx, args);
}

function $on() {
  return apply(getEmitter(), '$on', Array.prototype.slice.call(arguments));
}

function $off() {
  return apply(getEmitter(), '$off', Array.prototype.slice.call(arguments));
}

function $once() {
  return apply(getEmitter(), '$once', Array.prototype.slice.call(arguments));
}

function $emit() {
  return apply(getEmitter(), '$emit', Array.prototype.slice.call(arguments));
}

var eventApi = /*#__PURE__*/Object.freeze({
  __proto__: null,
  $on: $on,
  $off: $off,
  $once: $once,
  $emit: $emit
});
var api = /*#__PURE__*/Object.freeze({
  __proto__: null
});
var MPPage = Page;
var MPComponent = Component;
var customizeRE = /:/g;
var customize = cached(function (str) {
  return camelize(str.replace(customizeRE, '-'));
});

function initTriggerEvent(mpInstance) {
  {
    if (!wx.canIUse || !wx.canIUse('nextTick')) {
      return;
    }
  }
  var oldTriggerEvent = mpInstance.triggerEvent;

  mpInstance.triggerEvent = function (event) {
    for (var _len3 = arguments.length, args = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
      args[_key3 - 1] = arguments[_key3];
    }

    return oldTriggerEvent.apply(mpInstance, [customize(event)].concat(args));
  };
}

function initHook(name, options, isComponent) {
  var oldHook = options[name];

  if (!oldHook) {
    options[name] = function () {
      initTriggerEvent(this);
    };
  } else {
    options[name] = function () {
      initTriggerEvent(this);

      for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
        args[_key4] = arguments[_key4];
      }

      return oldHook.apply(this, args);
    };
  }
}

if (!MPPage.__$wrappered) {
  MPPage.__$wrappered = true;

  Page = function Page() {
    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    initHook('onLoad', options);
    return MPPage(options);
  };

  Page.after = MPPage.after;

  Component = function Component() {
    var options = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
    initHook('created', options);
    return MPComponent(options);
  };
}

var PAGE_EVENT_HOOKS = ['onPullDownRefresh', 'onReachBottom', 'onAddToFavorites', 'onShareTimeline', 'onShareAppMessage', 'onPageScroll', 'onResize', 'onTabItemTap'];

function initMocks(vm, mocks) {
  var mpInstance = vm.$mp[vm.mpType];
  mocks.forEach(function (mock) {
    if (hasOwn(mpInstance, mock)) {
      vm[mock] = mpInstance[mock];
    }
  });
}

function hasHook(hook, vueOptions) {
  if (!vueOptions) {
    return true;
  }

  if (_vue.default.options && Array.isArray(_vue.default.options[hook])) {
    return true;
  }

  vueOptions = vueOptions.default || vueOptions;

  if (isFn(vueOptions)) {
    if (isFn(vueOptions.extendOptions[hook])) {
      return true;
    }

    if (vueOptions.super && vueOptions.super.options && Array.isArray(vueOptions.super.options[hook])) {
      return true;
    }

    return false;
  }

  if (isFn(vueOptions[hook])) {
    return true;
  }

  var mixins = vueOptions.mixins;

  if (Array.isArray(mixins)) {
    return !!mixins.find(function (mixin) {
      return hasHook(hook, mixin);
    });
  }
}

function initHooks(mpOptions, hooks, vueOptions) {
  hooks.forEach(function (hook) {
    if (hasHook(hook, vueOptions)) {
      mpOptions[hook] = function (args) {
        return this.$vm && this.$vm.__call_hook(hook, args);
      };
    }
  });
}

function initVueComponent(Vue, vueOptions) {
  vueOptions = vueOptions.default || vueOptions;
  var VueComponent;

  if (isFn(vueOptions)) {
    VueComponent = vueOptions;
  } else {
    VueComponent = Vue.extend(vueOptions);
  }

  vueOptions = VueComponent.options;
  return [VueComponent, vueOptions];
}

function initSlots(vm, vueSlots) {
  if (Array.isArray(vueSlots) && vueSlots.length) {
    var $slots = Object.create(null);
    vueSlots.forEach(function (slotName) {
      $slots[slotName] = true;
    });
    vm.$scopedSlots = vm.$slots = $slots;
  }
}

function initVueIds(vueIds, mpInstance) {
  vueIds = (vueIds || '').split(',');
  var len = vueIds.length;

  if (len === 1) {
    mpInstance._$vueId = vueIds[0];
  } else if (len === 2) {
    mpInstance._$vueId = vueIds[0];
    mpInstance._$vuePid = vueIds[1];
  }
}

function initData(vueOptions, context) {
  var data = vueOptions.data || {};
  var methods = vueOptions.methods || {};

  if (typeof data === 'function') {
    try {
      data = data.call(context); // 支持 Vue.prototype 上挂的数据
    } catch (e) {
      if (Object({"VUE_APP_NAME":"","VUE_APP_PLATFORM":"mp-weixin","NODE_ENV":"development","BASE_URL":"/"}).VUE_APP_DEBUG) {
        console.warn('根据 Vue 的 data 函数初始化小程序 data 失败，请尽量确保 data 函数中不访问 vm 对象，否则可能影响首次数据渲染速度。', data);
      }
    }
  } else {
    try {
      // 对 data 格式化
      data = JSON.parse(JSON.stringify(data));
    } catch (e) {}
  }

  if (!isPlainObject(data)) {
    data = {};
  }

  Object.keys(methods).forEach(function (methodName) {
    if (context.__lifecycle_hooks__.indexOf(methodName) === -1 && !hasOwn(data, methodName)) {
      data[methodName] = methods[methodName];
    }
  });
  return data;
}

var PROP_TYPES = [String, Number, Boolean, Object, Array, null];

function createObserver(name) {
  return function observer(newVal, oldVal) {
    if (this.$vm) {
      this.$vm[name] = newVal; // 为了触发其他非 render watcher
    }
  };
}

function initBehaviors(vueOptions, initBehavior) {
  var vueBehaviors = vueOptions.behaviors;
  var vueExtends = vueOptions.extends;
  var vueMixins = vueOptions.mixins;
  var vueProps = vueOptions.props;

  if (!vueProps) {
    vueOptions.props = vueProps = [];
  }

  var behaviors = [];

  if (Array.isArray(vueBehaviors)) {
    vueBehaviors.forEach(function (behavior) {
      behaviors.push(behavior.replace('uni://', "wx".concat("://")));

      if (behavior === 'uni://form-field') {
        if (Array.isArray(vueProps)) {
          vueProps.push('name');
          vueProps.push('value');
        } else {
          vueProps.name = {
            type: String,
            default: ''
          };
          vueProps.value = {
            type: [String, Number, Boolean, Array, Object, Date],
            default: ''
          };
        }
      }
    });
  }

  if (isPlainObject(vueExtends) && vueExtends.props) {
    behaviors.push(initBehavior({
      properties: initProperties(vueExtends.props, true)
    }));
  }

  if (Array.isArray(vueMixins)) {
    vueMixins.forEach(function (vueMixin) {
      if (isPlainObject(vueMixin) && vueMixin.props) {
        behaviors.push(initBehavior({
          properties: initProperties(vueMixin.props, true)
        }));
      }
    });
  }

  return behaviors;
}

function parsePropType(key, type, defaultValue, file) {
  // [String]=>String
  if (Array.isArray(type) && type.length === 1) {
    return type[0];
  }

  return type;
}

function initProperties(props) {
  var isBehavior = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  var file = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
  var properties = {};

  if (!isBehavior) {
    properties.vueId = {
      type: String,
      value: ''
    }; // 用于字节跳动小程序模拟抽象节点

    properties.generic = {
      type: Object,
      value: null
    }; // scopedSlotsCompiler auto

    properties.scopedSlotsCompiler = {
      type: String,
      value: ''
    };
    properties.vueSlots = {
      // 小程序不能直接定义 $slots 的 props，所以通过 vueSlots 转换到 $slots
      type: null,
      value: [],
      observer: function observer(newVal, oldVal) {
        var $slots = Object.create(null);
        newVal.forEach(function (slotName) {
          $slots[slotName] = true;
        });
        this.setData({
          $slots: $slots
        });
      }
    };
  }

  if (Array.isArray(props)) {
    // ['title']
    props.forEach(function (key) {
      properties[key] = {
        type: null,
        observer: createObserver(key)
      };
    });
  } else if (isPlainObject(props)) {
    // {title:{type:String,default:''},content:String}
    Object.keys(props).forEach(function (key) {
      var opts = props[key];

      if (isPlainObject(opts)) {
        // title:{type:String,default:''}
        var value = opts.default;

        if (isFn(value)) {
          value = value();
        }

        opts.type = parsePropType(key, opts.type);
        properties[key] = {
          type: PROP_TYPES.indexOf(opts.type) !== -1 ? opts.type : null,
          value: value,
          observer: createObserver(key)
        };
      } else {
        // content:String
        var type = parsePropType(key, opts);
        properties[key] = {
          type: PROP_TYPES.indexOf(type) !== -1 ? type : null,
          observer: createObserver(key)
        };
      }
    });
  }

  return properties;
}

function wrapper$1(event) {
  // TODO 又得兼容 mpvue 的 mp 对象
  try {
    event.mp = JSON.parse(JSON.stringify(event));
  } catch (e) {}

  event.stopPropagation = noop;
  event.preventDefault = noop;
  event.target = event.target || {};

  if (!hasOwn(event, 'detail')) {
    event.detail = {};
  }

  if (hasOwn(event, 'markerId')) {
    event.detail = _typeof(event.detail) === 'object' ? event.detail : {};
    event.detail.markerId = event.markerId;
  }

  if (isPlainObject(event.detail)) {
    event.target = Object.assign({}, event.target, event.detail);
  }

  return event;
}

function getExtraValue(vm, dataPathsArray) {
  var context = vm;
  dataPathsArray.forEach(function (dataPathArray) {
    var dataPath = dataPathArray[0];
    var value = dataPathArray[2];

    if (dataPath || typeof value !== 'undefined') {
      // ['','',index,'disable']
      var propPath = dataPathArray[1];
      var valuePath = dataPathArray[3];
      var vFor;

      if (Number.isInteger(dataPath)) {
        vFor = dataPath;
      } else if (!dataPath) {
        vFor = context;
      } else if (typeof dataPath === 'string' && dataPath) {
        if (dataPath.indexOf('#s#') === 0) {
          vFor = dataPath.substr(3);
        } else {
          vFor = vm.__get_value(dataPath, context);
        }
      }

      if (Number.isInteger(vFor)) {
        context = value;
      } else if (!propPath) {
        context = vFor[value];
      } else {
        if (Array.isArray(vFor)) {
          context = vFor.find(function (vForItem) {
            return vm.__get_value(propPath, vForItem) === value;
          });
        } else if (isPlainObject(vFor)) {
          context = Object.keys(vFor).find(function (vForKey) {
            return vm.__get_value(propPath, vFor[vForKey]) === value;
          });
        } else {
          console.error('v-for 暂不支持循环数据：', vFor);
        }
      }

      if (valuePath) {
        context = vm.__get_value(valuePath, context);
      }
    }
  });
  return context;
}

function processEventExtra(vm, extra, event) {
  var extraObj = {};

  if (Array.isArray(extra) && extra.length) {
    /**
     *[
     *    ['data.items', 'data.id', item.data.id],
     *    ['metas', 'id', meta.id]
     *],
     *[
     *    ['data.items', 'data.id', item.data.id],
     *    ['metas', 'id', meta.id]
     *],
     *'test'
     */
    extra.forEach(function (dataPath, index) {
      if (typeof dataPath === 'string') {
        if (!dataPath) {
          // model,prop.sync
          extraObj['$' + index] = vm;
        } else {
          if (dataPath === '$event') {
            // $event
            extraObj['$' + index] = event;
          } else if (dataPath === 'arguments') {
            if (event.detail && event.detail.__args__) {
              extraObj['$' + index] = event.detail.__args__;
            } else {
              extraObj['$' + index] = [event];
            }
          } else if (dataPath.indexOf('$event.') === 0) {
            // $event.target.value
            extraObj['$' + index] = vm.__get_value(dataPath.replace('$event.', ''), event);
          } else {
            extraObj['$' + index] = vm.__get_value(dataPath);
          }
        }
      } else {
        extraObj['$' + index] = getExtraValue(vm, dataPath);
      }
    });
  }

  return extraObj;
}

function getObjByArray(arr) {
  var obj = {};

  for (var i = 1; i < arr.length; i++) {
    var element = arr[i];
    obj[element[0]] = element[1];
  }

  return obj;
}

function processEventArgs(vm, event) {
  var args = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : [];
  var extra = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : [];
  var isCustom = arguments.length > 4 ? arguments[4] : undefined;
  var methodName = arguments.length > 5 ? arguments[5] : undefined;
  var isCustomMPEvent = false; // wxcomponent 组件，传递原始 event 对象

  if (isCustom) {
    // 自定义事件
    isCustomMPEvent = event.currentTarget && event.currentTarget.dataset && event.currentTarget.dataset.comType === 'wx';

    if (!args.length) {
      // 无参数，直接传入 event 或 detail 数组
      if (isCustomMPEvent) {
        return [event];
      }

      return event.detail.__args__ || event.detail;
    }
  }

  var extraObj = processEventExtra(vm, extra, event);
  var ret = [];
  args.forEach(function (arg) {
    if (arg === '$event') {
      if (methodName === '__set_model' && !isCustom) {
        // input v-model value
        ret.push(event.target.value);
      } else {
        if (isCustom && !isCustomMPEvent) {
          ret.push(event.detail.__args__[0]);
        } else {
          // wxcomponent 组件或内置组件
          ret.push(event);
        }
      }
    } else {
      if (Array.isArray(arg) && arg[0] === 'o') {
        ret.push(getObjByArray(arg));
      } else if (typeof arg === 'string' && hasOwn(extraObj, arg)) {
        ret.push(extraObj[arg]);
      } else {
        ret.push(arg);
      }
    }
  });
  return ret;
}

var ONCE = '~';
var CUSTOM = '^';

function isMatchEventType(eventType, optType) {
  return eventType === optType || optType === 'regionchange' && (eventType === 'begin' || eventType === 'end');
}

function getContextVm(vm) {
  var $parent = vm.$parent; // 父组件是 scoped slots 或者其他自定义组件时继续查找

  while ($parent && $parent.$parent && ($parent.$options.generic || $parent.$parent.$options.generic || $parent.$scope._$vuePid)) {
    $parent = $parent.$parent;
  }

  return $parent && $parent.$parent;
}

function handleEvent(event) {
  var _this = this;

  event = wrapper$1(event); // [['tap',[['handle',[1,2,a]],['handle1',[1,2,a]]]]]

  var dataset = (event.currentTarget || event.target).dataset;

  if (!dataset) {
    return console.warn('事件信息不存在');
  }

  var eventOpts = dataset.eventOpts || dataset['event-opts']; // 支付宝 web-view 组件 dataset 非驼峰

  if (!eventOpts) {
    return console.warn('事件信息不存在');
  } // [['handle',[1,2,a]],['handle1',[1,2,a]]]


  var eventType = event.type;
  var ret = [];
  eventOpts.forEach(function (eventOpt) {
    var type = eventOpt[0];
    var eventsArray = eventOpt[1];
    var isCustom = type.charAt(0) === CUSTOM;
    type = isCustom ? type.slice(1) : type;
    var isOnce = type.charAt(0) === ONCE;
    type = isOnce ? type.slice(1) : type;

    if (eventsArray && isMatchEventType(eventType, type)) {
      eventsArray.forEach(function (eventArray) {
        var methodName = eventArray[0];

        if (methodName) {
          var handlerCtx = _this.$vm;

          if (handlerCtx.$options.generic) {
            // mp-weixin,mp-toutiao 抽象节点模拟 scoped slots
            handlerCtx = getContextVm(handlerCtx) || handlerCtx;
          }

          if (methodName === '$emit') {
            handlerCtx.$emit.apply(handlerCtx, processEventArgs(_this.$vm, event, eventArray[1], eventArray[2], isCustom, methodName));
            return;
          }

          var handler = handlerCtx[methodName];

          if (!isFn(handler)) {
            throw new Error(" _vm.".concat(methodName, " is not a function"));
          }

          if (isOnce) {
            if (handler.once) {
              return;
            }

            handler.once = true;
          }

          var params = processEventArgs(_this.$vm, event, eventArray[1], eventArray[2], isCustom, methodName);
          params = Array.isArray(params) ? params : []; // 参数尾部增加原始事件对象用于复杂表达式内获取额外数据

          if (/=\s*\S+\.eventParams\s*\|\|\s*\S+\[['"]event-params['"]\]/.test(handler.toString())) {
            // eslint-disable-next-line no-sparse-arrays
            params = params.concat([,,,,,,,,,, event]);
          }

          ret.push(handler.apply(handlerCtx, params));
        }
      });
    }
  });

  if (eventType === 'input' && ret.length === 1 && typeof ret[0] !== 'undefined') {
    return ret[0];
  }
}

var locale;
{
  locale = wx.getSystemInfoSync().language;
}
var i18n = (0, _uniI18n.initVueI18n)(locale, {});
var t = i18n.t;
var i18nMixin = i18n.mixin = {
  beforeCreate: function beforeCreate() {
    var _this2 = this;

    var unwatch = i18n.i18n.watchLocale(function () {
      _this2.$forceUpdate();
    });
    this.$once('hook:beforeDestroy', function () {
      unwatch();
    });
  },
  methods: {
    $$t: function $$t(key, values) {
      return t(key, values);
    }
  }
};
var setLocale$1 = i18n.setLocale;
var getLocale$1 = i18n.getLocale;

function initAppLocale(Vue, appVm, locale) {
  var state = Vue.observable({
    locale: locale || i18n.getLocale()
  });
  var localeWatchers = [];

  appVm.$watchLocale = function (fn) {
    localeWatchers.push(fn);
  };

  Object.defineProperty(appVm, '$locale', {
    get: function get() {
      return state.locale;
    },
    set: function set(v) {
      state.locale = v;
      localeWatchers.forEach(function (watch) {
        return watch(v);
      });
    }
  });
}

var eventChannels = {};
var eventChannelStack = [];

function getEventChannel(id) {
  if (id) {
    var eventChannel = eventChannels[id];
    delete eventChannels[id];
    return eventChannel;
  }

  return eventChannelStack.shift();
}

var hooks = ['onShow', 'onHide', 'onError', 'onPageNotFound', 'onThemeChange', 'onUnhandledRejection'];

function initEventChannel() {
  _vue.default.prototype.getOpenerEventChannel = function () {
    // 微信小程序使用自身getOpenerEventChannel
    {
      return this.$scope.getOpenerEventChannel();
    }
  };

  var callHook = _vue.default.prototype.__call_hook;

  _vue.default.prototype.__call_hook = function (hook, args) {
    if (hook === 'onLoad' && args && args.__id__) {
      this.__eventChannel__ = getEventChannel(args.__id__);
      delete args.__id__;
    }

    return callHook.call(this, hook, args);
  };
}

function initScopedSlotsParams() {
  var center = {};
  var parents = {};

  _vue.default.prototype.$hasScopedSlotsParams = function (vueId) {
    var has = center[vueId];

    if (!has) {
      parents[vueId] = this;
      this.$on('hook:destory', function () {
        delete parents[vueId];
      });
    }

    return has;
  };

  _vue.default.prototype.$getScopedSlotsParams = function (vueId, name, key) {
    var data = center[vueId];

    if (data) {
      var object = data[name] || {};
      return key ? object[key] : object;
    } else {
      parents[vueId] = this;
      this.$on('hook:destory', function () {
        delete parents[vueId];
      });
    }
  };

  _vue.default.prototype.$setScopedSlotsParams = function (name, value) {
    var vueIds = this.$options.propsData.vueId;

    if (vueIds) {
      var vueId = vueIds.split(',')[0];
      var object = center[vueId] = center[vueId] || {};
      object[name] = value;

      if (parents[vueId]) {
        parents[vueId].$forceUpdate();
      }
    }
  };

  _vue.default.mixin({
    destroyed: function destroyed() {
      var propsData = this.$options.propsData;
      var vueId = propsData && propsData.vueId;

      if (vueId) {
        delete center[vueId];
        delete parents[vueId];
      }
    }
  });
}

function parseBaseApp(vm, _ref3) {
  var mocks = _ref3.mocks,
      initRefs = _ref3.initRefs;
  initEventChannel();
  {
    initScopedSlotsParams();
  }

  if (vm.$options.store) {
    _vue.default.prototype.$store = vm.$options.store;
  }

  uniIdMixin(_vue.default);
  _vue.default.prototype.mpHost = "mp-weixin";

  _vue.default.mixin({
    beforeCreate: function beforeCreate() {
      if (!this.$options.mpType) {
        return;
      }

      this.mpType = this.$options.mpType;
      this.$mp = _defineProperty({
        data: {}
      }, this.mpType, this.$options.mpInstance);
      this.$scope = this.$options.mpInstance;
      delete this.$options.mpType;
      delete this.$options.mpInstance;

      if (this.mpType === 'page' && typeof getApp === 'function') {
        // hack vue-i18n
        var app = getApp();

        if (app.$vm && app.$vm.$i18n) {
          this._i18n = app.$vm.$i18n;
        }
      }

      if (this.mpType !== 'app') {
        initRefs(this);
        initMocks(this, mocks);
      }
    }
  });

  var appOptions = {
    onLaunch: function onLaunch(args) {
      if (this.$vm) {
        // 已经初始化过了，主要是为了百度，百度 onShow 在 onLaunch 之前
        return;
      }

      {
        if (wx.canIUse && !wx.canIUse('nextTick')) {
          // 事实 上2.2.3 即可，简单使用 2.3.0 的 nextTick 判断
          console.error('当前微信基础库版本过低，请将 微信开发者工具-详情-项目设置-调试基础库版本 更换为`2.3.0`以上');
        }
      }
      this.$vm = vm;
      this.$vm.$mp = {
        app: this
      };
      this.$vm.$scope = this; // vm 上也挂载 globalData

      this.$vm.globalData = this.globalData;
      this.$vm._isMounted = true;

      this.$vm.__call_hook('mounted', args);

      this.$vm.__call_hook('onLaunch', args);
    }
  }; // 兼容旧版本 globalData

  appOptions.globalData = vm.$options.globalData || {}; // 将 methods 中的方法挂在 getApp() 中

  var methods = vm.$options.methods;

  if (methods) {
    Object.keys(methods).forEach(function (name) {
      appOptions[name] = methods[name];
    });
  }

  initAppLocale(_vue.default, vm, wx.getSystemInfoSync().language || 'zh-Hans');
  initHooks(appOptions, hooks);
  return appOptions;
}

var mocks = ['__route__', '__wxExparserNodeId__', '__wxWebviewId__'];

function findVmByVueId(vm, vuePid) {
  var $children = vm.$children; // 优先查找直属(反向查找:https://github.com/dcloudio/uni-app/issues/1200)

  for (var i = $children.length - 1; i >= 0; i--) {
    var childVm = $children[i];

    if (childVm.$scope._$vueId === vuePid) {
      return childVm;
    }
  } // 反向递归查找


  var parentVm;

  for (var _i = $children.length - 1; _i >= 0; _i--) {
    parentVm = findVmByVueId($children[_i], vuePid);

    if (parentVm) {
      return parentVm;
    }
  }
}

function initBehavior(options) {
  return Behavior(options);
}

function isPage() {
  return !!this.route;
}

function initRelation(detail) {
  this.triggerEvent('__l', detail);
}

function selectAllComponents(mpInstance, selector, $refs) {
  var components = mpInstance.selectAllComponents(selector);
  components.forEach(function (component) {
    var ref = component.dataset.ref;
    $refs[ref] = component.$vm || component;
    {
      if (component.dataset.vueGeneric === 'scoped') {
        component.selectAllComponents('.scoped-ref').forEach(function (scopedComponent) {
          selectAllComponents(scopedComponent, selector, $refs);
        });
      }
    }
  });
}

function initRefs(vm) {
  var mpInstance = vm.$scope;
  Object.defineProperty(vm, '$refs', {
    get: function get() {
      var $refs = {};
      selectAllComponents(mpInstance, '.vue-ref', $refs); // TODO 暂不考虑 for 中的 scoped

      var forComponents = mpInstance.selectAllComponents('.vue-ref-in-for');
      forComponents.forEach(function (component) {
        var ref = component.dataset.ref;

        if (!$refs[ref]) {
          $refs[ref] = [];
        }

        $refs[ref].push(component.$vm || component);
      });
      return $refs;
    }
  });
}

function handleLink(event) {
  var _ref4 = event.detail || event.value,
      vuePid = _ref4.vuePid,
      vueOptions = _ref4.vueOptions; // detail 是微信,value 是百度(dipatch)


  var parentVm;

  if (vuePid) {
    parentVm = findVmByVueId(this.$vm, vuePid);
  }

  if (!parentVm) {
    parentVm = this.$vm;
  }

  vueOptions.parent = parentVm;
}

function parseApp(vm) {
  return parseBaseApp(vm, {
    mocks: mocks,
    initRefs: initRefs
  });
}

function createApp(vm) {
  App(parseApp(vm));
  return vm;
}

var encodeReserveRE = /[!'()*]/g;

var encodeReserveReplacer = function encodeReserveReplacer(c) {
  return '%' + c.charCodeAt(0).toString(16);
};

var commaRE = /%2C/g; // fixed encodeURIComponent which is more conformant to RFC3986:
// - escapes [!'()*]
// - preserve commas

var encode = function encode(str) {
  return encodeURIComponent(str).replace(encodeReserveRE, encodeReserveReplacer).replace(commaRE, ',');
};

function stringifyQuery(obj) {
  var encodeStr = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : encode;
  var res = obj ? Object.keys(obj).map(function (key) {
    var val = obj[key];

    if (val === undefined) {
      return '';
    }

    if (val === null) {
      return encodeStr(key);
    }

    if (Array.isArray(val)) {
      var result = [];
      val.forEach(function (val2) {
        if (val2 === undefined) {
          return;
        }

        if (val2 === null) {
          result.push(encodeStr(key));
        } else {
          result.push(encodeStr(key) + '=' + encodeStr(val2));
        }
      });
      return result.join('&');
    }

    return encodeStr(key) + '=' + encodeStr(val);
  }).filter(function (x) {
    return x.length > 0;
  }).join('&') : null;
  return res ? "?".concat(res) : '';
}

function parseBaseComponent(vueComponentOptions) {
  var _ref5 = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
      isPage = _ref5.isPage,
      initRelation = _ref5.initRelation;

  var _initVueComponent = initVueComponent(_vue.default, vueComponentOptions),
      _initVueComponent2 = _slicedToArray(_initVueComponent, 2),
      VueComponent = _initVueComponent2[0],
      vueOptions = _initVueComponent2[1];

  var options = _objectSpread({
    multipleSlots: true,
    addGlobalClass: true
  }, vueOptions.options || {});

  {
    // 微信 multipleSlots 部分情况有 bug，导致内容顺序错乱 如 u-list，提供覆盖选项
    if (vueOptions['mp-weixin'] && vueOptions['mp-weixin'].options) {
      Object.assign(options, vueOptions['mp-weixin'].options);
    }
  }
  var componentOptions = {
    options: options,
    data: initData(vueOptions, _vue.default.prototype),
    behaviors: initBehaviors(vueOptions, initBehavior),
    properties: initProperties(vueOptions.props, false, vueOptions.__file),
    lifetimes: {
      attached: function attached() {
        var properties = this.properties;
        var options = {
          mpType: isPage.call(this) ? 'page' : 'component',
          mpInstance: this,
          propsData: properties
        };
        initVueIds(properties.vueId, this); // 处理父子关系

        initRelation.call(this, {
          vuePid: this._$vuePid,
          vueOptions: options
        }); // 初始化 vue 实例

        this.$vm = new VueComponent(options); // 处理$slots,$scopedSlots（暂不支持动态变化$slots）

        initSlots(this.$vm, properties.vueSlots); // 触发首次 setData

        this.$vm.$mount();
      },
      ready: function ready() {
        // 当组件 props 默认值为 true，初始化时传入 false 会导致 created,ready 触发, 但 attached 不触发
        // https://developers.weixin.qq.com/community/develop/doc/00066ae2844cc0f8eb883e2a557800
        if (this.$vm) {
          this.$vm._isMounted = true;

          this.$vm.__call_hook('mounted');

          this.$vm.__call_hook('onReady');
        }
      },
      detached: function detached() {
        this.$vm && this.$vm.$destroy();
      }
    },
    pageLifetimes: {
      show: function show(args) {
        this.$vm && this.$vm.__call_hook('onPageShow', args);
      },
      hide: function hide() {
        this.$vm && this.$vm.__call_hook('onPageHide');
      },
      resize: function resize(size) {
        this.$vm && this.$vm.__call_hook('onPageResize', size);
      }
    },
    methods: {
      __l: handleLink,
      __e: handleEvent
    }
  }; // externalClasses

  if (vueOptions.externalClasses) {
    componentOptions.externalClasses = vueOptions.externalClasses;
  }

  if (Array.isArray(vueOptions.wxsCallMethods)) {
    vueOptions.wxsCallMethods.forEach(function (callMethod) {
      componentOptions.methods[callMethod] = function (args) {
        return this.$vm[callMethod](args);
      };
    });
  }

  if (isPage) {
    return componentOptions;
  }

  return [componentOptions, VueComponent];
}

function parseComponent(vueComponentOptions) {
  return parseBaseComponent(vueComponentOptions, {
    isPage: isPage,
    initRelation: initRelation
  });
}

var hooks$1 = ['onShow', 'onHide', 'onUnload'];
hooks$1.push.apply(hooks$1, PAGE_EVENT_HOOKS);

function parseBasePage(vuePageOptions, _ref6) {
  var isPage = _ref6.isPage,
      initRelation = _ref6.initRelation;
  var pageOptions = parseComponent(vuePageOptions);
  initHooks(pageOptions.methods, hooks$1, vuePageOptions);

  pageOptions.methods.onLoad = function (query) {
    this.options = query;
    var copyQuery = Object.assign({}, query);
    delete copyQuery.__id__;
    this.$page = {
      fullPath: '/' + (this.route || this.is) + stringifyQuery(copyQuery)
    };
    this.$vm.$mp.query = query; // 兼容 mpvue

    this.$vm.__call_hook('onLoad', query);
  };

  return pageOptions;
}

function parsePage(vuePageOptions) {
  return parseBasePage(vuePageOptions, {
    isPage: isPage,
    initRelation: initRelation
  });
}

function createPage(vuePageOptions) {
  {
    return Component(parsePage(vuePageOptions));
  }
}

function createComponent(vueOptions) {
  {
    return Component(parseComponent(vueOptions));
  }
}

function createSubpackageApp(vm) {
  var appOptions = parseApp(vm);
  var app = getApp({
    allowDefault: true
  });
  vm.$scope = app;
  var globalData = app.globalData;

  if (globalData) {
    Object.keys(appOptions.globalData).forEach(function (name) {
      if (!hasOwn(globalData, name)) {
        globalData[name] = appOptions.globalData[name];
      }
    });
  }

  Object.keys(appOptions).forEach(function (name) {
    if (!hasOwn(app, name)) {
      app[name] = appOptions[name];
    }
  });

  if (isFn(appOptions.onShow) && wx.onAppShow) {
    wx.onAppShow(function () {
      for (var _len5 = arguments.length, args = new Array(_len5), _key5 = 0; _key5 < _len5; _key5++) {
        args[_key5] = arguments[_key5];
      }

      vm.__call_hook('onShow', args);
    });
  }

  if (isFn(appOptions.onHide) && wx.onAppHide) {
    wx.onAppHide(function () {
      for (var _len6 = arguments.length, args = new Array(_len6), _key6 = 0; _key6 < _len6; _key6++) {
        args[_key6] = arguments[_key6];
      }

      vm.__call_hook('onHide', args);
    });
  }

  if (isFn(appOptions.onLaunch)) {
    var args = wx.getLaunchOptionsSync && wx.getLaunchOptionsSync();

    vm.__call_hook('onLaunch', args);
  }

  return vm;
}

function createPlugin(vm) {
  var appOptions = parseApp(vm);

  if (isFn(appOptions.onShow) && wx.onAppShow) {
    wx.onAppShow(function () {
      for (var _len7 = arguments.length, args = new Array(_len7), _key7 = 0; _key7 < _len7; _key7++) {
        args[_key7] = arguments[_key7];
      }

      appOptions.onShow.apply(vm, args);
    });
  }

  if (isFn(appOptions.onHide) && wx.onAppHide) {
    wx.onAppHide(function () {
      for (var _len8 = arguments.length, args = new Array(_len8), _key8 = 0; _key8 < _len8; _key8++) {
        args[_key8] = arguments[_key8];
      }

      appOptions.onHide.apply(vm, args);
    });
  }

  if (isFn(appOptions.onLaunch)) {
    var args = wx.getLaunchOptionsSync && wx.getLaunchOptionsSync();
    appOptions.onLaunch.call(vm, args);
  }

  return vm;
}

todos.forEach(function (todoApi) {
  protocols[todoApi] = false;
});
canIUses.forEach(function (canIUseApi) {
  var apiName = protocols[canIUseApi] && protocols[canIUseApi].name ? protocols[canIUseApi].name : canIUseApi;

  if (!wx.canIUse(apiName)) {
    protocols[canIUseApi] = false;
  }
});
var uni = {};

if (typeof Proxy !== 'undefined' && "mp-weixin" !== 'app-plus') {
  uni = new Proxy({}, {
    get: function get(target, name) {
      if (hasOwn(target, name)) {
        return target[name];
      }

      if (baseApi[name]) {
        return baseApi[name];
      }

      if (api[name]) {
        return promisify(name, api[name]);
      }

      {
        if (extraApi[name]) {
          return promisify(name, extraApi[name]);
        }

        if (todoApis[name]) {
          return promisify(name, todoApis[name]);
        }
      }

      if (eventApi[name]) {
        return eventApi[name];
      }

      if (!hasOwn(wx, name) && !hasOwn(protocols, name)) {
        return;
      }

      return promisify(name, wrapper(name, wx[name]));
    },
    set: function set(target, name, value) {
      target[name] = value;
      return true;
    }
  });
} else {
  Object.keys(baseApi).forEach(function (name) {
    uni[name] = baseApi[name];
  });
  {
    Object.keys(todoApis).forEach(function (name) {
      uni[name] = promisify(name, todoApis[name]);
    });
    Object.keys(extraApi).forEach(function (name) {
      uni[name] = promisify(name, todoApis[name]);
    });
  }
  Object.keys(eventApi).forEach(function (name) {
    uni[name] = eventApi[name];
  });
  Object.keys(api).forEach(function (name) {
    uni[name] = promisify(name, api[name]);
  });
  Object.keys(wx).forEach(function (name) {
    if (hasOwn(wx, name) || hasOwn(protocols, name)) {
      uni[name] = promisify(name, wrapper(name, wx[name]));
    }
  });
}

wx.createApp = createApp;
wx.createPage = createPage;
wx.createComponent = createComponent;
wx.createSubpackageApp = createSubpackageApp;
wx.createPlugin = createPlugin;
var uni$1 = uni;
var _default = uni$1;
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./../../../webpack/buildin/global.js */ 2)))

/***/ }),

/***/ 11:
/*!**********************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js ***!
  \**********************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return normalizeComponent; });
/* globals __VUE_SSR_CONTEXT__ */

// IMPORTANT: Do NOT use ES2015 features in this file (except for modules).
// This module is a runtime utility for cleaner component module output and will
// be included in the final webpack user bundle.

function normalizeComponent (
  scriptExports,
  render,
  staticRenderFns,
  functionalTemplate,
  injectStyles,
  scopeId,
  moduleIdentifier, /* server only */
  shadowMode, /* vue-cli only */
  components, // fixed by xxxxxx auto components
  renderjs // fixed by xxxxxx renderjs
) {
  // Vue.extend constructor export interop
  var options = typeof scriptExports === 'function'
    ? scriptExports.options
    : scriptExports

  // fixed by xxxxxx auto components
  if (components) {
    if (!options.components) {
      options.components = {}
    }
    var hasOwn = Object.prototype.hasOwnProperty
    for (var name in components) {
      if (hasOwn.call(components, name) && !hasOwn.call(options.components, name)) {
        options.components[name] = components[name]
      }
    }
  }
  // fixed by xxxxxx renderjs
  if (renderjs) {
    (renderjs.beforeCreate || (renderjs.beforeCreate = [])).unshift(function() {
      this[renderjs.__module] = this
    });
    (options.mixins || (options.mixins = [])).push(renderjs)
  }

  // render functions
  if (render) {
    options.render = render
    options.staticRenderFns = staticRenderFns
    options._compiled = true
  }

  // functional template
  if (functionalTemplate) {
    options.functional = true
  }

  // scopedId
  if (scopeId) {
    options._scopeId = 'data-v-' + scopeId
  }

  var hook
  if (moduleIdentifier) { // server build
    hook = function (context) {
      // 2.3 injection
      context =
        context || // cached call
        (this.$vnode && this.$vnode.ssrContext) || // stateful
        (this.parent && this.parent.$vnode && this.parent.$vnode.ssrContext) // functional
      // 2.2 with runInNewContext: true
      if (!context && typeof __VUE_SSR_CONTEXT__ !== 'undefined') {
        context = __VUE_SSR_CONTEXT__
      }
      // inject component styles
      if (injectStyles) {
        injectStyles.call(this, context)
      }
      // register component module identifier for async chunk inferrence
      if (context && context._registeredComponents) {
        context._registeredComponents.add(moduleIdentifier)
      }
    }
    // used by ssr in case component is cached and beforeCreate
    // never gets called
    options._ssrRegister = hook
  } else if (injectStyles) {
    hook = shadowMode
      ? function () { injectStyles.call(this, this.$root.$options.shadowRoot) }
      : injectStyles
  }

  if (hook) {
    if (options.functional) {
      // for template-only hot-reload because in that case the render fn doesn't
      // go through the normalizer
      options._injectStyles = hook
      // register for functioal component in vue file
      var originalRender = options.render
      options.render = function renderWithStyleInjection (h, context) {
        hook.call(context)
        return originalRender(h, context)
      }
    } else {
      // inject component registration as beforeCreate hook
      var existing = options.beforeCreate
      options.beforeCreate = existing
        ? [].concat(existing, hook)
        : [hook]
    }
  }

  return {
    exports: scriptExports,
    options: options
  }
}


/***/ }),

/***/ 115:
/*!*****************************!*\
  !*** ./src/util/sysutil.js ***!
  \*****************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var sysutil = {
  isDuringDate: function isDuringDate(begdateStr, enddateStr) {
    var curDate = new Date(),
        begdate = new Date(begdateStr),
        enddate = new Date(enddateStr);
    if (curDate >= begdate && curDate <= enddate) return true;
    return false;
  },
  isPasted: function isPasted(begdateStr, enddateStr) {
    var curDate = new Date(),
        begdate = new Date(begdateStr),
        enddate = new Date(enddateStr);
    if (curDate > enddate) return true;
    return false;
  }
};

Date.prototype.format = function (fmt) {
  var o = {
    "M+": this.getMonth() + 1,
    //月份
    "d+": this.getDate(),
    //日
    "H+": this.getHours(),
    //小时
    "m+": this.getMinutes(),
    //分
    "s+": this.getSeconds(),
    //秒
    "q+": Math.floor((this.getMonth() + 3) / 3),
    //季度
    "S": this.getMilliseconds() //毫秒

  };
  if (/(y+)/.test(fmt)) fmt = fmt.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length));

  for (var k in o) {
    if (new RegExp("(" + k + ")").test(fmt)) fmt = fmt.replace(RegExp.$1, RegExp.$1.length == 1 ? o[k] : ("00" + o[k]).substr(("" + o[k]).length));
  }

  return fmt;
};

var _default = {
  dateutil: sysutil
};
exports.default = _default;

/***/ }),

/***/ 116:
/*!*****************************!*\
  !*** ./src/util/vueutil.js ***!
  \*****************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.VueUtil = exports.ModalDialogUtils = void 0;

Date.prototype.format = function (fmt) {
  var o = {
    "M+": this.getMonth() + 1,
    //月份
    "d+": this.getDate(),
    //日
    "H+": this.getHours(),
    //小时
    "m+": this.getMinutes(),
    //分
    "s+": this.getSeconds(),
    //秒
    "q+": Math.floor((this.getMonth() + 3) / 3),
    //季度
    "S": this.getMilliseconds() //毫秒

  };
  if (/(y+)/.test(fmt)) fmt = fmt.replace(RegExp.$1, (this.getFullYear() + "").substr(4 - RegExp.$1.length));

  for (var k in o) {
    if (new RegExp("(" + k + ")").test(fmt)) fmt = fmt.replace(RegExp.$1, RegExp.$1.length == 1 ? o[k] : ("00" + o[k]).substr(("" + o[k]).length));
  }

  return fmt;
};

var ModalDialogUtils = {
  data: function data() {
    return {
      dlgParam: {},
      dlgTitle: "",
      dlgVisible: false
    };
  },
  components: {},
  props: {
    param: {
      type: Object
    }
  },
  methods: {
    showDlg: function showDlg(item, dlg, actiontype) {
      if (typeof dlg != "string") {
        this.$message.error("对话框参数异常");
        return;
      }

      if (this.$refs[dlg] == null) {
        this.$message.error("没找到窗体");
        return;
      }

      this.$refs[dlg].show(item, actiontype);
    }
  }
};
exports.ModalDialogUtils = ModalDialogUtils;

var VueUtil = function VueUtil(vue) {
  this.http = vue.$http;
  this.alert = vue.$alert;
  this.confirm = vue.$confirm;
  this.message = vue.$message;
  this.isDuringDate = function (begdateStr, enddateStr) {
    var curDate = new Date(),
        begdate = new Date(begdateStr),
        enddate = new Date(enddateStr);
    if (curDate >= begdate && curDate <= enddate) return true;
    return false;
  }, this.isPasted = function (begdateStr, enddateStr) {
    var curDate = new Date(),
        begdate = new Date(begdateStr),
        enddate = new Date(enddateStr);
    if (curDate > enddate) return true;
    return false;
  };
};

exports.VueUtil = VueUtil;

/***/ }),

/***/ 12:
/*!***************************************************!*\
  !*** ./src/components/myvalidator/myValidator.js ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 3));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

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
var MyValidator = function MyValidator(scope, options) {
  var that = this;

  var _init = function _init() {
    that.methods = {
      required: function required(data) {
        if (data == null) {
          return false;
        }

        if (parseFloat(data).toString() != "NaN") {
          return true;
        }

        if (_typeof(data) == 'object') {
          if (data.length > 0) {
            return true;
          } else {
            return false;
          }
        }

        data = data.replace(/\s+/g, "");

        if (data != '' && data != null && data != undefined) {
          return true;
        }

        return false;
      },
      maxlength: function maxlength(data, len) {
        if (data.length <= len) {
          return true;
        }

        return false;
      },
      minlength: function minlength(data, len) {
        if (data.length >= len) {
          return true;
        }

        return false;
      },
      mobile: function mobile(data) {
        var mobile = /^(13[0-9]{9})|(18[0-9]{9})|(14[0-9]{9})|(17[0-9]{9})|(15[0-9]{9})$/;
        return mobile.test(data);
      },
      email: function email(data) {
        var email = /^[a-zA-Z0-9_-]+@[a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+$/;
        return email.test(data);
      },
      number: function number(data) {
        var number = /^[0-9]+(.[0-9]+)?$/;
        return number.test(data);
      },

      /**
       * 整数
       * @param data
       * @returns {boolean}
       */
      digits: function digits(data) {
        var number = /^[0-9]+$/;
        return number.test(data);
      },
      min: function min(data, number) {
        if (data >= number) {
          return true;
        }

        return false;
      },
      max: function max(data, number) {
        if (data <= number) {
          return true;
        }

        return false;
      },
      equalTo: function equalTo(v, typeVal, data) {
        return v == data[typeVal];
      },

      /**
       * 身份证
       * @param data
       * @returns {boolean}
       */
      idcardno: function idcardno(data) {
        var check = /^[1-9]\d{5}[1-9]\d{3}((0[1-9])|(1[0-2]))((0[1-9])|([1-2][0-9])|(3[0-1]))\d{3}(\d|x|X)$/.test(data);
        return check;
      },
      //正则测试
      regex: function regex(data, typeVal) {
        if (typeVal == null) return false;
        return typeVal.test(data);
      }
    };
    that.messages = {
      required: "请输入必填字段",
      maxlength: "您最多可输入{0}个字符.",
      minlength: "您最少可输入{0}个字符.",
      mobile: "请输入正确的手机号",
      email: "请输入正确的邮箱",
      number: '请输入正确的数字',
      min: '最小值不能小于{0}',
      max: '最大值不能超过{0}'
    };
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
  };

  this.valid = function (data) {
    if (this.rules == null || this.rules.length == 0) return true; //设置vue实例

    scope.errors = {};

    for (var key in this.rules) {
      var it = this.rules[key];
      var rule = it.rule == null ? it : it.rule;

      for (var type in rule) {
        //验证一个属性
        this.validate(key, type, data);
      }
    }

    var errorCount = propCount(scope.errors);

    if (errorCount > 0 && this.validateOptions.isShowErrors) {
      console.log("errors=", scope.errors);

      var _key = firstKey(scope.errors);

      if (this.validateOptions.errorTipStyle == "Modal") showErrorWithUniModal.call(this, _key);
      if (this.validateOptions.errorTipStyle == "Embed") showErrorEmbed.call(this, _key);
    }

    return errorCount == 0;
  };
  /**验证**/


  this.validate = function (name, type, data) {
    if (scope.errors == null) {
      scope.errors = {};
      console.log("设置错误");
    } //清除错误记录


    if (scope.errors[name] != null && scope.errors[name][type] != null) {
      scope.$delete(scope.errors[name], type);
      var count = propCount(scope.errors[name]);
      if (count == 0) scope.$delete(scope.errors, name);
    }

    var it = this.rules[name];
    var rule = it.rule == null ? it : it.rule;
    var val = data[name] || "";
    var typeVal = rule[type];
    var invokeMethod = this.methods[type];
    Object.assign(this.messages, rule.messages);

    if (invokeMethod && !invokeMethod(val, typeVal, data)) {
      if (scope.errors[name] != null) _vue.default.set(scope.errors[name], type, this.messages[type]);else {
        _vue.default.set(scope.errors, name, {});

        _vue.default.set(scope.errors[name], type, this.messages[type]);
      }
    } //console.log("scope.errors=", scope.errors);

  };

  this.addMethod = function (name, callback) {
    this.methods[name] = callback;
  };
  /**
   * 设置验证规则
   * @param rules
   * @param options
   */


  this.setRules = function (rules, options) {
    this.rules = rules;
    if (options != null) Object.assign(this.validateOptions, options);
  };

  var propCount = function propCount(obj) {
    var count = 0;

    for (var key in obj) {
      if (obj.hasOwnProperty(key)) {
        count++;
      }
    }

    return count;
  };

  var firstKey = function firstKey(obj) {
    for (var key in obj) {
      if (obj.hasOwnProperty(key)) {
        return key;
      }
    }

    return null;
  };
  /**
   * 显示错误消息
   * @param key
   */


  var showErrorEmbed = function showErrorEmbed(key) {
    if (scope == null || key == null) return;

    if (scope.errors == null) {
      console.log("请设置errors");
      return;
    }

    if (this.rules[key] == null) {
      console.log("没有找到相关验证规则");
      return;
    }

    var el = this.rules[key].dom;
    if (el == null) return;

    if (scope.errors[key] != null) {
      for (var type in scope.errors[key]) {
        var selector = "[name=".concat(key, "_").concat(type, "]");
        var errorLabels = el.parentNode.querySelectorAll(selector);
        var tagName = this.validateOptions.errorTagName;
        var errorClass = this.validateOptions.errorClass; //存在错误则添加提示

        if (errorLabels.length == 0 && scope.errors[key][type] != null) {
          var errorCon = "<".concat(tagName, " name=\"").concat(key, "_").concat(type, "\"   class=\"").concat(errorClass, "\">").concat(scope.errors[key][type], "</").concat(tagName, ">");
          el.parentNode.appendHTML(errorCon);
        } else {
          ///不存在错误 并且有错误提示则移除
          if (scope.errors[key][type] == null && errorLabels.length > 0) {
            for (var i = 0; i < errorLabels.length; i++) {
              el.parentNode.removeChild(errorLabels[i]);
            }
          }
        }
      }
    } else {
      var it = this.rules[key];

      for (var _type in it.rule) {
        var _selector = "[name=".concat(key, "_").concat(_type, "]");

        var _errorLabels = el.parentNode.querySelectorAll(_selector);

        for (var _i = 0; _i < _errorLabels.length; _i++) {
          el.parentNode.removeChild(_errorLabels[_i]);
        }
      }
    }
  }; //模态提示错误


  var showErrorWithUniModal = function showErrorWithUniModal(key) {
    if (scope == null || key == null) return;

    if (scope.errors == null) {
      console.log("请设置errors");
      return;
    }

    if (this.rules[key] == null) {
      console.log("没有找到相关验证规则");
      return;
    }

    var e = scope.errors[key];
    if (e == null) return;
    var errorTip = "";

    for (var type in e) {
      errorTip = errorTip + e[type];
    }

    console.log("errorTip", errorTip);
    uni.showToast({
      icon: 'none',
      title: errorTip
    });
  };

  _init();
};

_vue.default.prototype.myValidator = {
  _getInstance: function _getInstance(options) {
    if (_vue.default.prototype.myValidator.instance == null) {
      _vue.default.prototype.myValidator.instance = new MyValidator(this, options);
      console.log("创建验证对象");
    }

    return _vue.default.prototype.myValidator.instance;
  },
  valid: function valid(data, options) {
    return _vue.default.prototype.myValidator._getInstance(options).valid(data);
  },
  addMethod: function addMethod(name, callback) {
    _vue.default.prototype.myValidator._getInstance().addMethod(name, callback);
  },
  setRules: function setRules(rules, options) {
    _vue.default.prototype.myValidator._getInstance(options).setRules(rules, options);
  }
};
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 129:
/*!**********************************!*\
  !*** ./src/assets/imgs/logo.png ***!
  \**********************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = "data:image/png;base64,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"

/***/ }),

/***/ 19:
/*!**********************************************************!*\
  !*** ./node_modules/@babel/runtime/regenerator/index.js ***!
  \**********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! regenerator-runtime */ 20);

/***/ }),

/***/ 2:
/*!***********************************!*\
  !*** (webpack)/buildin/global.js ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports) {

var g;

// This works in non-strict mode
g = (function() {
	return this;
})();

try {
	// This works if eval is allowed (see CSP)
	g = g || new Function("return this")();
} catch (e) {
	// This works if the window reference is available
	if (typeof window === "object") g = window;
}

// g can still be undefined, but nothing to do about it...
// We return undefined, instead of nothing here, so it's
// easier to handle this case. if(!global) { ...}

module.exports = g;


/***/ }),

/***/ 20:
/*!************************************************************!*\
  !*** ./node_modules/regenerator-runtime/runtime-module.js ***!
  \************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

/**
 * Copyright (c) 2014-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

// This method of obtaining a reference to the global object needs to be
// kept identical to the way it is obtained in runtime.js
var g = (function() {
  return this || (typeof self === "object" && self);
})() || Function("return this")();

// Use `getOwnPropertyNames` because not all browsers support calling
// `hasOwnProperty` on the global `self` object in a worker. See #183.
var hadRuntime = g.regeneratorRuntime &&
  Object.getOwnPropertyNames(g).indexOf("regeneratorRuntime") >= 0;

// Save the old regeneratorRuntime in case it needs to be restored later.
var oldRuntime = hadRuntime && g.regeneratorRuntime;

// Force reevalutation of runtime.js.
g.regeneratorRuntime = undefined;

module.exports = __webpack_require__(/*! ./runtime */ 21);

if (hadRuntime) {
  // Restore the original runtime.
  g.regeneratorRuntime = oldRuntime;
} else {
  // Remove the global property added by runtime.js.
  try {
    delete g.regeneratorRuntime;
  } catch(e) {
    g.regeneratorRuntime = undefined;
  }
}


/***/ }),

/***/ 21:
/*!*****************************************************!*\
  !*** ./node_modules/regenerator-runtime/runtime.js ***!
  \*****************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

/**
 * Copyright (c) 2014-present, Facebook, Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

!(function(global) {
  "use strict";

  var Op = Object.prototype;
  var hasOwn = Op.hasOwnProperty;
  var undefined; // More compressible than void 0.
  var $Symbol = typeof Symbol === "function" ? Symbol : {};
  var iteratorSymbol = $Symbol.iterator || "@@iterator";
  var asyncIteratorSymbol = $Symbol.asyncIterator || "@@asyncIterator";
  var toStringTagSymbol = $Symbol.toStringTag || "@@toStringTag";

  var inModule = typeof module === "object";
  var runtime = global.regeneratorRuntime;
  if (runtime) {
    if (inModule) {
      // If regeneratorRuntime is defined globally and we're in a module,
      // make the exports object identical to regeneratorRuntime.
      module.exports = runtime;
    }
    // Don't bother evaluating the rest of this file if the runtime was
    // already defined globally.
    return;
  }

  // Define the runtime globally (as expected by generated code) as either
  // module.exports (if we're in a module) or a new, empty object.
  runtime = global.regeneratorRuntime = inModule ? module.exports : {};

  function wrap(innerFn, outerFn, self, tryLocsList) {
    // If outerFn provided and outerFn.prototype is a Generator, then outerFn.prototype instanceof Generator.
    var protoGenerator = outerFn && outerFn.prototype instanceof Generator ? outerFn : Generator;
    var generator = Object.create(protoGenerator.prototype);
    var context = new Context(tryLocsList || []);

    // The ._invoke method unifies the implementations of the .next,
    // .throw, and .return methods.
    generator._invoke = makeInvokeMethod(innerFn, self, context);

    return generator;
  }
  runtime.wrap = wrap;

  // Try/catch helper to minimize deoptimizations. Returns a completion
  // record like context.tryEntries[i].completion. This interface could
  // have been (and was previously) designed to take a closure to be
  // invoked without arguments, but in all the cases we care about we
  // already have an existing method we want to call, so there's no need
  // to create a new function object. We can even get away with assuming
  // the method takes exactly one argument, since that happens to be true
  // in every case, so we don't have to touch the arguments object. The
  // only additional allocation required is the completion record, which
  // has a stable shape and so hopefully should be cheap to allocate.
  function tryCatch(fn, obj, arg) {
    try {
      return { type: "normal", arg: fn.call(obj, arg) };
    } catch (err) {
      return { type: "throw", arg: err };
    }
  }

  var GenStateSuspendedStart = "suspendedStart";
  var GenStateSuspendedYield = "suspendedYield";
  var GenStateExecuting = "executing";
  var GenStateCompleted = "completed";

  // Returning this object from the innerFn has the same effect as
  // breaking out of the dispatch switch statement.
  var ContinueSentinel = {};

  // Dummy constructor functions that we use as the .constructor and
  // .constructor.prototype properties for functions that return Generator
  // objects. For full spec compliance, you may wish to configure your
  // minifier not to mangle the names of these two functions.
  function Generator() {}
  function GeneratorFunction() {}
  function GeneratorFunctionPrototype() {}

  // This is a polyfill for %IteratorPrototype% for environments that
  // don't natively support it.
  var IteratorPrototype = {};
  IteratorPrototype[iteratorSymbol] = function () {
    return this;
  };

  var getProto = Object.getPrototypeOf;
  var NativeIteratorPrototype = getProto && getProto(getProto(values([])));
  if (NativeIteratorPrototype &&
      NativeIteratorPrototype !== Op &&
      hasOwn.call(NativeIteratorPrototype, iteratorSymbol)) {
    // This environment has a native %IteratorPrototype%; use it instead
    // of the polyfill.
    IteratorPrototype = NativeIteratorPrototype;
  }

  var Gp = GeneratorFunctionPrototype.prototype =
    Generator.prototype = Object.create(IteratorPrototype);
  GeneratorFunction.prototype = Gp.constructor = GeneratorFunctionPrototype;
  GeneratorFunctionPrototype.constructor = GeneratorFunction;
  GeneratorFunctionPrototype[toStringTagSymbol] =
    GeneratorFunction.displayName = "GeneratorFunction";

  // Helper for defining the .next, .throw, and .return methods of the
  // Iterator interface in terms of a single ._invoke method.
  function defineIteratorMethods(prototype) {
    ["next", "throw", "return"].forEach(function(method) {
      prototype[method] = function(arg) {
        return this._invoke(method, arg);
      };
    });
  }

  runtime.isGeneratorFunction = function(genFun) {
    var ctor = typeof genFun === "function" && genFun.constructor;
    return ctor
      ? ctor === GeneratorFunction ||
        // For the native GeneratorFunction constructor, the best we can
        // do is to check its .name property.
        (ctor.displayName || ctor.name) === "GeneratorFunction"
      : false;
  };

  runtime.mark = function(genFun) {
    if (Object.setPrototypeOf) {
      Object.setPrototypeOf(genFun, GeneratorFunctionPrototype);
    } else {
      genFun.__proto__ = GeneratorFunctionPrototype;
      if (!(toStringTagSymbol in genFun)) {
        genFun[toStringTagSymbol] = "GeneratorFunction";
      }
    }
    genFun.prototype = Object.create(Gp);
    return genFun;
  };

  // Within the body of any async function, `await x` is transformed to
  // `yield regeneratorRuntime.awrap(x)`, so that the runtime can test
  // `hasOwn.call(value, "__await")` to determine if the yielded value is
  // meant to be awaited.
  runtime.awrap = function(arg) {
    return { __await: arg };
  };

  function AsyncIterator(generator) {
    function invoke(method, arg, resolve, reject) {
      var record = tryCatch(generator[method], generator, arg);
      if (record.type === "throw") {
        reject(record.arg);
      } else {
        var result = record.arg;
        var value = result.value;
        if (value &&
            typeof value === "object" &&
            hasOwn.call(value, "__await")) {
          return Promise.resolve(value.__await).then(function(value) {
            invoke("next", value, resolve, reject);
          }, function(err) {
            invoke("throw", err, resolve, reject);
          });
        }

        return Promise.resolve(value).then(function(unwrapped) {
          // When a yielded Promise is resolved, its final value becomes
          // the .value of the Promise<{value,done}> result for the
          // current iteration.
          result.value = unwrapped;
          resolve(result);
        }, function(error) {
          // If a rejected Promise was yielded, throw the rejection back
          // into the async generator function so it can be handled there.
          return invoke("throw", error, resolve, reject);
        });
      }
    }

    var previousPromise;

    function enqueue(method, arg) {
      function callInvokeWithMethodAndArg() {
        return new Promise(function(resolve, reject) {
          invoke(method, arg, resolve, reject);
        });
      }

      return previousPromise =
        // If enqueue has been called before, then we want to wait until
        // all previous Promises have been resolved before calling invoke,
        // so that results are always delivered in the correct order. If
        // enqueue has not been called before, then it is important to
        // call invoke immediately, without waiting on a callback to fire,
        // so that the async generator function has the opportunity to do
        // any necessary setup in a predictable way. This predictability
        // is why the Promise constructor synchronously invokes its
        // executor callback, and why async functions synchronously
        // execute code before the first await. Since we implement simple
        // async functions in terms of async generators, it is especially
        // important to get this right, even though it requires care.
        previousPromise ? previousPromise.then(
          callInvokeWithMethodAndArg,
          // Avoid propagating failures to Promises returned by later
          // invocations of the iterator.
          callInvokeWithMethodAndArg
        ) : callInvokeWithMethodAndArg();
    }

    // Define the unified helper method that is used to implement .next,
    // .throw, and .return (see defineIteratorMethods).
    this._invoke = enqueue;
  }

  defineIteratorMethods(AsyncIterator.prototype);
  AsyncIterator.prototype[asyncIteratorSymbol] = function () {
    return this;
  };
  runtime.AsyncIterator = AsyncIterator;

  // Note that simple async functions are implemented on top of
  // AsyncIterator objects; they just return a Promise for the value of
  // the final result produced by the iterator.
  runtime.async = function(innerFn, outerFn, self, tryLocsList) {
    var iter = new AsyncIterator(
      wrap(innerFn, outerFn, self, tryLocsList)
    );

    return runtime.isGeneratorFunction(outerFn)
      ? iter // If outerFn is a generator, return the full iterator.
      : iter.next().then(function(result) {
          return result.done ? result.value : iter.next();
        });
  };

  function makeInvokeMethod(innerFn, self, context) {
    var state = GenStateSuspendedStart;

    return function invoke(method, arg) {
      if (state === GenStateExecuting) {
        throw new Error("Generator is already running");
      }

      if (state === GenStateCompleted) {
        if (method === "throw") {
          throw arg;
        }

        // Be forgiving, per 25.3.3.3.3 of the spec:
        // https://people.mozilla.org/~jorendorff/es6-draft.html#sec-generatorresume
        return doneResult();
      }

      context.method = method;
      context.arg = arg;

      while (true) {
        var delegate = context.delegate;
        if (delegate) {
          var delegateResult = maybeInvokeDelegate(delegate, context);
          if (delegateResult) {
            if (delegateResult === ContinueSentinel) continue;
            return delegateResult;
          }
        }

        if (context.method === "next") {
          // Setting context._sent for legacy support of Babel's
          // function.sent implementation.
          context.sent = context._sent = context.arg;

        } else if (context.method === "throw") {
          if (state === GenStateSuspendedStart) {
            state = GenStateCompleted;
            throw context.arg;
          }

          context.dispatchException(context.arg);

        } else if (context.method === "return") {
          context.abrupt("return", context.arg);
        }

        state = GenStateExecuting;

        var record = tryCatch(innerFn, self, context);
        if (record.type === "normal") {
          // If an exception is thrown from innerFn, we leave state ===
          // GenStateExecuting and loop back for another invocation.
          state = context.done
            ? GenStateCompleted
            : GenStateSuspendedYield;

          if (record.arg === ContinueSentinel) {
            continue;
          }

          return {
            value: record.arg,
            done: context.done
          };

        } else if (record.type === "throw") {
          state = GenStateCompleted;
          // Dispatch the exception by looping back around to the
          // context.dispatchException(context.arg) call above.
          context.method = "throw";
          context.arg = record.arg;
        }
      }
    };
  }

  // Call delegate.iterator[context.method](context.arg) and handle the
  // result, either by returning a { value, done } result from the
  // delegate iterator, or by modifying context.method and context.arg,
  // setting context.delegate to null, and returning the ContinueSentinel.
  function maybeInvokeDelegate(delegate, context) {
    var method = delegate.iterator[context.method];
    if (method === undefined) {
      // A .throw or .return when the delegate iterator has no .throw
      // method always terminates the yield* loop.
      context.delegate = null;

      if (context.method === "throw") {
        if (delegate.iterator.return) {
          // If the delegate iterator has a return method, give it a
          // chance to clean up.
          context.method = "return";
          context.arg = undefined;
          maybeInvokeDelegate(delegate, context);

          if (context.method === "throw") {
            // If maybeInvokeDelegate(context) changed context.method from
            // "return" to "throw", let that override the TypeError below.
            return ContinueSentinel;
          }
        }

        context.method = "throw";
        context.arg = new TypeError(
          "The iterator does not provide a 'throw' method");
      }

      return ContinueSentinel;
    }

    var record = tryCatch(method, delegate.iterator, context.arg);

    if (record.type === "throw") {
      context.method = "throw";
      context.arg = record.arg;
      context.delegate = null;
      return ContinueSentinel;
    }

    var info = record.arg;

    if (! info) {
      context.method = "throw";
      context.arg = new TypeError("iterator result is not an object");
      context.delegate = null;
      return ContinueSentinel;
    }

    if (info.done) {
      // Assign the result of the finished delegate to the temporary
      // variable specified by delegate.resultName (see delegateYield).
      context[delegate.resultName] = info.value;

      // Resume execution at the desired location (see delegateYield).
      context.next = delegate.nextLoc;

      // If context.method was "throw" but the delegate handled the
      // exception, let the outer generator proceed normally. If
      // context.method was "next", forget context.arg since it has been
      // "consumed" by the delegate iterator. If context.method was
      // "return", allow the original .return call to continue in the
      // outer generator.
      if (context.method !== "return") {
        context.method = "next";
        context.arg = undefined;
      }

    } else {
      // Re-yield the result returned by the delegate method.
      return info;
    }

    // The delegate iterator is finished, so forget it and continue with
    // the outer generator.
    context.delegate = null;
    return ContinueSentinel;
  }

  // Define Generator.prototype.{next,throw,return} in terms of the
  // unified ._invoke helper method.
  defineIteratorMethods(Gp);

  Gp[toStringTagSymbol] = "Generator";

  // A Generator should always return itself as the iterator object when the
  // @@iterator function is called on it. Some browsers' implementations of the
  // iterator prototype chain incorrectly implement this, causing the Generator
  // object to not be returned from this call. This ensures that doesn't happen.
  // See https://github.com/facebook/regenerator/issues/274 for more details.
  Gp[iteratorSymbol] = function() {
    return this;
  };

  Gp.toString = function() {
    return "[object Generator]";
  };

  function pushTryEntry(locs) {
    var entry = { tryLoc: locs[0] };

    if (1 in locs) {
      entry.catchLoc = locs[1];
    }

    if (2 in locs) {
      entry.finallyLoc = locs[2];
      entry.afterLoc = locs[3];
    }

    this.tryEntries.push(entry);
  }

  function resetTryEntry(entry) {
    var record = entry.completion || {};
    record.type = "normal";
    delete record.arg;
    entry.completion = record;
  }

  function Context(tryLocsList) {
    // The root entry object (effectively a try statement without a catch
    // or a finally block) gives us a place to store values thrown from
    // locations where there is no enclosing try statement.
    this.tryEntries = [{ tryLoc: "root" }];
    tryLocsList.forEach(pushTryEntry, this);
    this.reset(true);
  }

  runtime.keys = function(object) {
    var keys = [];
    for (var key in object) {
      keys.push(key);
    }
    keys.reverse();

    // Rather than returning an object with a next method, we keep
    // things simple and return the next function itself.
    return function next() {
      while (keys.length) {
        var key = keys.pop();
        if (key in object) {
          next.value = key;
          next.done = false;
          return next;
        }
      }

      // To avoid creating an additional object, we just hang the .value
      // and .done properties off the next function object itself. This
      // also ensures that the minifier will not anonymize the function.
      next.done = true;
      return next;
    };
  };

  function values(iterable) {
    if (iterable) {
      var iteratorMethod = iterable[iteratorSymbol];
      if (iteratorMethod) {
        return iteratorMethod.call(iterable);
      }

      if (typeof iterable.next === "function") {
        return iterable;
      }

      if (!isNaN(iterable.length)) {
        var i = -1, next = function next() {
          while (++i < iterable.length) {
            if (hasOwn.call(iterable, i)) {
              next.value = iterable[i];
              next.done = false;
              return next;
            }
          }

          next.value = undefined;
          next.done = true;

          return next;
        };

        return next.next = next;
      }
    }

    // Return an iterator with no values.
    return { next: doneResult };
  }
  runtime.values = values;

  function doneResult() {
    return { value: undefined, done: true };
  }

  Context.prototype = {
    constructor: Context,

    reset: function(skipTempReset) {
      this.prev = 0;
      this.next = 0;
      // Resetting context._sent for legacy support of Babel's
      // function.sent implementation.
      this.sent = this._sent = undefined;
      this.done = false;
      this.delegate = null;

      this.method = "next";
      this.arg = undefined;

      this.tryEntries.forEach(resetTryEntry);

      if (!skipTempReset) {
        for (var name in this) {
          // Not sure about the optimal order of these conditions:
          if (name.charAt(0) === "t" &&
              hasOwn.call(this, name) &&
              !isNaN(+name.slice(1))) {
            this[name] = undefined;
          }
        }
      }
    },

    stop: function() {
      this.done = true;

      var rootEntry = this.tryEntries[0];
      var rootRecord = rootEntry.completion;
      if (rootRecord.type === "throw") {
        throw rootRecord.arg;
      }

      return this.rval;
    },

    dispatchException: function(exception) {
      if (this.done) {
        throw exception;
      }

      var context = this;
      function handle(loc, caught) {
        record.type = "throw";
        record.arg = exception;
        context.next = loc;

        if (caught) {
          // If the dispatched exception was caught by a catch block,
          // then let that catch block handle the exception normally.
          context.method = "next";
          context.arg = undefined;
        }

        return !! caught;
      }

      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        var record = entry.completion;

        if (entry.tryLoc === "root") {
          // Exception thrown outside of any try block that could handle
          // it, so set the completion value of the entire function to
          // throw the exception.
          return handle("end");
        }

        if (entry.tryLoc <= this.prev) {
          var hasCatch = hasOwn.call(entry, "catchLoc");
          var hasFinally = hasOwn.call(entry, "finallyLoc");

          if (hasCatch && hasFinally) {
            if (this.prev < entry.catchLoc) {
              return handle(entry.catchLoc, true);
            } else if (this.prev < entry.finallyLoc) {
              return handle(entry.finallyLoc);
            }

          } else if (hasCatch) {
            if (this.prev < entry.catchLoc) {
              return handle(entry.catchLoc, true);
            }

          } else if (hasFinally) {
            if (this.prev < entry.finallyLoc) {
              return handle(entry.finallyLoc);
            }

          } else {
            throw new Error("try statement without catch or finally");
          }
        }
      }
    },

    abrupt: function(type, arg) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        if (entry.tryLoc <= this.prev &&
            hasOwn.call(entry, "finallyLoc") &&
            this.prev < entry.finallyLoc) {
          var finallyEntry = entry;
          break;
        }
      }

      if (finallyEntry &&
          (type === "break" ||
           type === "continue") &&
          finallyEntry.tryLoc <= arg &&
          arg <= finallyEntry.finallyLoc) {
        // Ignore the finally entry if control is not jumping to a
        // location outside the try/catch block.
        finallyEntry = null;
      }

      var record = finallyEntry ? finallyEntry.completion : {};
      record.type = type;
      record.arg = arg;

      if (finallyEntry) {
        this.method = "next";
        this.next = finallyEntry.finallyLoc;
        return ContinueSentinel;
      }

      return this.complete(record);
    },

    complete: function(record, afterLoc) {
      if (record.type === "throw") {
        throw record.arg;
      }

      if (record.type === "break" ||
          record.type === "continue") {
        this.next = record.arg;
      } else if (record.type === "return") {
        this.rval = this.arg = record.arg;
        this.method = "return";
        this.next = "end";
      } else if (record.type === "normal" && afterLoc) {
        this.next = afterLoc;
      }

      return ContinueSentinel;
    },

    finish: function(finallyLoc) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        if (entry.finallyLoc === finallyLoc) {
          this.complete(entry.completion, entry.afterLoc);
          resetTryEntry(entry);
          return ContinueSentinel;
        }
      }
    },

    "catch": function(tryLoc) {
      for (var i = this.tryEntries.length - 1; i >= 0; --i) {
        var entry = this.tryEntries[i];
        if (entry.tryLoc === tryLoc) {
          var record = entry.completion;
          if (record.type === "throw") {
            var thrown = record.arg;
            resetTryEntry(entry);
          }
          return thrown;
        }
      }

      // The context.catch method must only be called with a location
      // argument that corresponds to a known catch block.
      throw new Error("illegal catch attempt");
    },

    delegateYield: function(iterable, resultName, nextLoc) {
      this.delegate = {
        iterator: values(iterable),
        resultName: resultName,
        nextLoc: nextLoc
      };

      if (this.method === "next") {
        // Deliberately forget the last sent value so that we don't
        // accidentally pass it on to the delegate.
        this.arg = undefined;
      }

      return ContinueSentinel;
    }
  };
})(
  // In sloppy mode, unbound `this` refers to the global object, fallback to
  // Function constructor if we're in global strict mode. That is sadly a form
  // of indirect eval which violates Content Security Policy.
  (function() {
    return this || (typeof self === "object" && self);
  })() || Function("return this")()
);


/***/ }),

/***/ 22:
/*!*****************************!*\
  !*** ./src/util/drapper.js ***!
  \*****************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) { symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); } keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(Object(source), true).forEach(function (key) { _defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

var promisify = function promisify(api) {
  return function (options) {
    for (var _len = arguments.length, params = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
      params[_key - 1] = arguments[_key];
    }

    return new Promise(function (resolve, reject) {
      api.apply(void 0, [Object.assign({}, options, {
        success: resolve,
        fail: reject
      })].concat(params));
    });
  };
};

var count = 0;

var myRequest = function myRequest(params) {
  count++;
  uni.showLoading({
    title: "加载中...",
    mask: true
  });
  var hostHead = getApp().globalData.hostHead || "";
  if (params.url != null && !(params.url.startsWith("http://") || params.url.startsWith("https://"))) params.url = hostHead + params.url;
  var method = (params.method || "GET").toUpperCase();
  var header = Object.assign({
    "content-type": "application/json;charset=UTF-8"
  }, params.header || {});
  var data = params.data;
  if (data != null && typeof data === "object") {
    data = JSON.stringify(data);
  }
  return new Promise(function (resolve, rejects) {
    uni.request({
      url: params.url,
      method: method,
      data: data,
      header: header,
      success: function success(result) {
        resolve(result.data);
      },
      fail: function fail(err) {
        rejects(err);
      },
      complete: function complete() {
        count--;
        if (count <= 0) uni.hideLoading();
      }
    });
  });
};

var _default = {
  myRequest: myRequest
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 254:
/*!********************************************!*\
  !*** ./src/components/evan-icons/icons.js ***!
  \********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _default = {
  "glass": "\uF000",
  "music": "\uF001",
  "search": "\uF002",
  "envelope-o": "\uF003",
  "heart": "\uF004",
  "star": "\uF005",
  "star-o": "\uF006",
  "user": "\uF007",
  "film": "\uF008",
  "th-large": "\uF009",
  "th": "\uF00A",
  "th-list": "\uF00B",
  "check": "\uF00C",
  "remove": "\uF00D",
  "close": "\uF00D",
  "times": "\uF00D",
  "search-plus": "\uF00E",
  "search-minus": "\uF010",
  "power-off": "\uF011",
  "signal": "\uF012",
  "gear": "\uF013",
  "cog": "\uF013",
  "trash-o": "\uF014",
  "home": "\uF015",
  "file-o": "\uF016",
  "clock-o": "\uF017",
  "road": "\uF018",
  "download": "\uF019",
  "arrow-circle-o-down": "\uF01A",
  "arrow-circle-o-up": "\uF01B",
  "inbox": "\uF01C",
  "play-circle-o": "\uF01D",
  "rotate-right": "\uF01E",
  "repeat": "\uF01E",
  "refresh": "\uF021",
  "list-alt": "\uF022",
  "lock": "\uF023",
  "flag": "\uF024",
  "headphones": "\uF025",
  "volume-off": "\uF026",
  "volume-down": "\uF027",
  "volume-up": "\uF028",
  "qrcode": "\uF029",
  "barcode": "\uF02A",
  "tag": "\uF02B",
  "tags": "\uF02C",
  "book": "\uF02D",
  "bookmark": "\uF02E",
  "print": "\uF02F",
  "camera": "\uF030",
  "font": "\uF031",
  "bold": "\uF032",
  "italic": "\uF033",
  "text-height": "\uF034",
  "text-width": "\uF035",
  "align-left": "\uF036",
  "align-center": "\uF037",
  "align-right": "\uF038",
  "align-justify": "\uF039",
  "list": "\uF03A",
  "dedent": "\uF03B",
  "outdent": "\uF03B",
  "indent": "\uF03C",
  "video-camera": "\uF03D",
  "photo": "\uF03E",
  "image": "\uF03E",
  "picture-o": "\uF03E",
  "pencil": "\uF040",
  "map-marker": "\uF041",
  "adjust": "\uF042",
  "tint": "\uF043",
  "edit": "\uF044",
  "pencil-square-o": "\uF044",
  "share-square-o": "\uF045",
  "check-square-o": "\uF046",
  "arrows": "\uF047",
  "step-backward": "\uF048",
  "fast-backward": "\uF049",
  "backward": "\uF04A",
  "play": "\uF04B",
  "pause": "\uF04C",
  "stop": "\uF04D",
  "forward": "\uF04E",
  "fast-forward": "\uF050",
  "step-forward": "\uF051",
  "eject": "\uF052",
  "chevron-left": "\uF053",
  "chevron-right": "\uF054",
  "plus-circle": "\uF055",
  "minus-circle": "\uF056",
  "times-circle": "\uF057",
  "check-circle": "\uF058",
  "question-circle": "\uF059",
  "info-circle": "\uF05A",
  "crosshairs": "\uF05B",
  "times-circle-o": "\uF05C",
  "check-circle-o": "\uF05D",
  "ban": "\uF05E",
  "arrow-left": "\uF060",
  "arrow-right": "\uF061",
  "arrow-up": "\uF062",
  "arrow-down": "\uF063",
  "mail-forward": "\uF064",
  "share": "\uF064",
  "expand": "\uF065",
  "compress": "\uF066",
  "plus": "\uF067",
  "minus": "\uF068",
  "asterisk": "\uF069",
  "exclamation-circle": "\uF06A",
  "gift": "\uF06B",
  "leaf": "\uF06C",
  "fire": "\uF06D",
  "eye": "\uF06E",
  "eye-slash": "\uF070",
  "warning": "\uF071",
  "exclamation-triangle": "\uF071",
  "plane": "\uF072",
  "calendar": "\uF073",
  "random": "\uF074",
  "comment": "\uF075",
  "magnet": "\uF076",
  "chevron-up": "\uF077",
  "chevron-down": "\uF078",
  "retweet": "\uF079",
  "shopping-cart": "\uF07A",
  "folder": "\uF07B",
  "folder-open": "\uF07C",
  "arrows-v": "\uF07D",
  "arrows-h": "\uF07E",
  "bar-chart-o": "\uF080",
  "bar-chart": "\uF080",
  "twitter-square": "\uF081",
  "facebook-square": "\uF082",
  "camera-retro": "\uF083",
  "key": "\uF084",
  "gears": "\uF085",
  "cogs": "\uF085",
  "comments": "\uF086",
  "thumbs-o-up": "\uF087",
  "thumbs-o-down": "\uF088",
  "star-half": "\uF089",
  "heart-o": "\uF08A",
  "sign-out": "\uF08B",
  "linkedin-square": "\uF08C",
  "thumb-tack": "\uF08D",
  "external-link": "\uF08E",
  "sign-in": "\uF090",
  "trophy": "\uF091",
  "github-square": "\uF092",
  "upload": "\uF093",
  "lemon-o": "\uF094",
  "phone": "\uF095",
  "square-o": "\uF096",
  "bookmark-o": "\uF097",
  "phone-square": "\uF098",
  "twitter": "\uF099",
  "facebook-f": "\uF09A",
  "facebook": "\uF09A",
  "github": "\uF09B",
  "unlock": "\uF09C",
  "credit-card": "\uF09D",
  "feed": "\uF09E",
  "rss": "\uF09E",
  "hdd-o": "\uF0A0",
  "bullhorn": "\uF0A1",
  "bell-o": "\uF0A2",
  "certificate": "\uF0A3",
  "hand-o-right": "\uF0A4",
  "hand-o-left": "\uF0A5",
  "hand-o-up": "\uF0A6",
  "hand-o-down": "\uF0A7",
  "arrow-circle-left": "\uF0A8",
  "arrow-circle-right": "\uF0A9",
  "arrow-circle-up": "\uF0AA",
  "arrow-circle-down": "\uF0AB",
  "globe": "\uF0AC",
  "wrench": "\uF0AD",
  "tasks": "\uF0AE",
  "filter": "\uF0B0",
  "briefcase": "\uF0B1",
  "arrows-alt": "\uF0B2",
  "group": "\uF0C0",
  "users": "\uF0C0",
  "chain": "\uF0C1",
  "link": "\uF0C1",
  "cloud": "\uF0C2",
  "flask": "\uF0C3",
  "cut": "\uF0C4",
  "scissors": "\uF0C4",
  "copy": "\uF0C5",
  "files-o": "\uF0C5",
  "paperclip": "\uF0C6",
  "save": "\uF0C7",
  "floppy-o": "\uF0C7",
  "square": "\uF0C8",
  "navicon": "\uF0C9",
  "reorder": "\uF0C9",
  "bars": "\uF0C9",
  "list-ul": "\uF0CA",
  "list-ol": "\uF0CB",
  "strikethrough": "\uF0CC",
  "underline": "\uF0CD",
  "table": "\uF0CE",
  "magic": "\uF0D0",
  "truck": "\uF0D1",
  "pinterest": "\uF0D2",
  "pinterest-square": "\uF0D3",
  "google-plus-square": "\uF0D4",
  "google-plus": "\uF0D5",
  "money": "\uF0D6",
  "caret-down": "\uF0D7",
  "caret-up": "\uF0D8",
  "caret-left": "\uF0D9",
  "caret-right": "\uF0DA",
  "columns": "\uF0DB",
  "unsorted": "\uF0DC",
  "sort": "\uF0DC",
  "sort-down": "\uF0DD",
  "sort-desc": "\uF0DD",
  "sort-up": "\uF0DE",
  "sort-asc": "\uF0DE",
  "envelope": "\uF0E0",
  "linkedin": "\uF0E1",
  "rotate-left": "\uF0E2",
  "undo": "\uF0E2",
  "legal": "\uF0E3",
  "gavel": "\uF0E3",
  "dashboard": "\uF0E4",
  "tachometer": "\uF0E4",
  "comment-o": "\uF0E5",
  "comments-o": "\uF0E6",
  "flash": "\uF0E7",
  "bolt": "\uF0E7",
  "sitemap": "\uF0E8",
  "umbrella": "\uF0E9",
  "paste": "\uF0EA",
  "clipboard": "\uF0EA",
  "lightbulb-o": "\uF0EB",
  "exchange": "\uF0EC",
  "cloud-download": "\uF0ED",
  "cloud-upload": "\uF0EE",
  "user-md": "\uF0F0",
  "stethoscope": "\uF0F1",
  "suitcase": "\uF0F2",
  "bell": "\uF0F3",
  "coffee": "\uF0F4",
  "cutlery": "\uF0F5",
  "file-text-o": "\uF0F6",
  "building-o": "\uF0F7",
  "hospital-o": "\uF0F8",
  "ambulance": "\uF0F9",
  "medkit": "\uF0FA",
  "fighter-jet": "\uF0FB",
  "beer": "\uF0FC",
  "h-square": "\uF0FD",
  "plus-square": "\uF0FE",
  "angle-double-left": "\uF100",
  "angle-double-right": "\uF101",
  "angle-double-up": "\uF102",
  "angle-double-down": "\uF103",
  "angle-left": "\uF104",
  "angle-right": "\uF105",
  "angle-up": "\uF106",
  "angle-down": "\uF107",
  "desktop": "\uF108",
  "laptop": "\uF109",
  "tablet": "\uF10A",
  "mobile-phone": "\uF10B",
  "mobile": "\uF10B",
  "circle-o": "\uF10C",
  "quote-left": "\uF10D",
  "quote-right": "\uF10E",
  "spinner": "\uF110",
  "circle": "\uF111",
  "mail-reply": "\uF112",
  "reply": "\uF112",
  "github-alt": "\uF113",
  "folder-o": "\uF114",
  "folder-open-o": "\uF115",
  "smile-o": "\uF118",
  "frown-o": "\uF119",
  "meh-o": "\uF11A",
  "gamepad": "\uF11B",
  "keyboard-o": "\uF11C",
  "flag-o": "\uF11D",
  "flag-checkered": "\uF11E",
  "terminal": "\uF120",
  "code": "\uF121",
  "mail-reply-all": "\uF122",
  "reply-all": "\uF122",
  "star-half-empty": "\uF123",
  "star-half-full": "\uF123",
  "star-half-o": "\uF123",
  "location-arrow": "\uF124",
  "crop": "\uF125",
  "code-fork": "\uF126",
  "unlink": "\uF127",
  "chain-broken": "\uF127",
  "question": "\uF128",
  "info": "\uF129",
  "exclamation": "\uF12A",
  "superscript": "\uF12B",
  "subscript": "\uF12C",
  "eraser": "\uF12D",
  "puzzle-piece": "\uF12E",
  "microphone": "\uF130",
  "microphone-slash": "\uF131",
  "shield": "\uF132",
  "calendar-o": "\uF133",
  "fire-extinguisher": "\uF134",
  "rocket": "\uF135",
  "maxcdn": "\uF136",
  "chevron-circle-left": "\uF137",
  "chevron-circle-right": "\uF138",
  "chevron-circle-up": "\uF139",
  "chevron-circle-down": "\uF13A",
  "html5": "\uF13B",
  "css3": "\uF13C",
  "anchor": "\uF13D",
  "unlock-alt": "\uF13E",
  "bullseye": "\uF140",
  "ellipsis-h": "\uF141",
  "ellipsis-v": "\uF142",
  "rss-square": "\uF143",
  "play-circle": "\uF144",
  "ticket": "\uF145",
  "minus-square": "\uF146",
  "minus-square-o": "\uF147",
  "level-up": "\uF148",
  "level-down": "\uF149",
  "check-square": "\uF14A",
  "pencil-square": "\uF14B",
  "external-link-square": "\uF14C",
  "share-square": "\uF14D",
  "compass": "\uF14E",
  "toggle-down": "\uF150",
  "caret-square-o-down": "\uF150",
  "toggle-up": "\uF151",
  "caret-square-o-up": "\uF151",
  "toggle-right": "\uF152",
  "caret-square-o-right": "\uF152",
  "fa-euro": "\uF153",
  "fa-eur": "\uF153",
  "gbp": "\uF154",
  "dollar": "\uF155",
  "usd": "\uF155",
  "rupee": "\uF156",
  "inr": "\uF156",
  "cny": "\uF157",
  "rmb": "\uF157",
  "yen": "\uF157",
  "jpy": "\uF157",
  "ruble": "\uF158",
  "rouble": "\uF158",
  "rub": "\uF158",
  "won": "\uF159",
  "krw": "\uF159",
  "bitcoin": "\uF15A",
  "btc": "\uF15A",
  "file": "\uF15B",
  "file-text": "\uF15C",
  "sort-alpha-asc": "\uF15D",
  "sort-alpha-desc": "\uF15E",
  "sort-amount-asc": "\uF160",
  "sort-amount-desc": "\uF161",
  "sort-numeric-asc": "\uF162",
  "sort-numeric-desc": "\uF163",
  "thumbs-up": "\uF164",
  "thumbs-down": "\uF165",
  "youtube-square": "\uF166",
  "youtube": "\uF167",
  "xing": "\uF168",
  "xing-square": "\uF169",
  "youtube-play": "\uF16A",
  "dropbox": "\uF16B",
  "stack-overflow": "\uF16C",
  "instagram": "\uF16D",
  "flickr": "\uF16E",
  "adn": "\uF170",
  "bitbucket": "\uF171",
  "bitbucket-square": "\uF172",
  "tumblr": "\uF173",
  "tumblr-square": "\uF174",
  "long-arrow-down": "\uF175",
  "long-arrow-up": "\uF176",
  "long-arrow-left": "\uF177",
  "long-arrow-right": "\uF178",
  "apple": "\uF179",
  "windows": "\uF17A",
  "android": "\uF17B",
  "linux": "\uF17C",
  "dribbble": "\uF17D",
  "skype": "\uF17E",
  "foursquare": "\uF180",
  "trello": "\uF181",
  "female": "\uF182",
  "male": "\uF183",
  "gittip": "\uF184",
  "gratipay": "\uF184",
  "sun-o": "\uF185",
  "moon-o": "\uF186",
  "archive": "\uF187",
  "bug": "\uF188",
  "vk": "\uF189",
  "weibo": "\uF18A",
  "renren": "\uF18B",
  "pagelines": "\uF18C",
  "stack-exchange": "\uF18D",
  "arrow-circle-o-right": "\uF18E",
  "arrow-circle-o-left": "\uF190",
  "toggle-left": "\uF191",
  "caret-square-o-left": "\uF191",
  "dot-circle-o": "\uF192",
  "wheelchair": "\uF193",
  "vimeo-square": "\uF194",
  "turkish-lira": "\uF195",
  "try": "\uF195",
  "plus-square-o": "\uF196",
  "space-shuttle": "\uF197",
  "slack": "\uF198",
  "envelope-square": "\uF199",
  "wordpress": "\uF19A",
  "openid": "\uF19B",
  "institution": "\uF19C",
  "bank": "\uF19C",
  "university": "\uF19C",
  "mortar-board": "\uF19D",
  "graduation-cap": "\uF19D",
  "yahoo": "\uF19E",
  "google": "\uF1A0",
  "reddit": "\uF1A1",
  "reddit-square": "\uF1A2",
  "stumbleupon-circle": "\uF1A3",
  "stumbleupon": "\uF1A4",
  "delicious": "\uF1A5",
  "digg": "\uF1A6",
  "pied-piper-pp": "\uF1A7",
  "pied-piper-alt": "\uF1A8",
  "drupal": "\uF1A9",
  "joomla": "\uF1AA",
  "language": "\uF1AB",
  "fax": "\uF1AC",
  "building": "\uF1AD",
  "child": "\uF1AE",
  "paw": "\uF1B0",
  "spoon": "\uF1B1",
  "cube": "\uF1B2",
  "cubes": "\uF1B3",
  "behance": "\uF1B4",
  "behance-square": "\uF1B5",
  "steam": "\uF1B6",
  "steam-square": "\uF1B7",
  "recycle": "\uF1B8",
  "automobile": "\uF1B9",
  "car": "\uF1B9",
  "cab": "\uF1BA",
  "taxi": "\uF1BA",
  "tree": "\uF1BB",
  "spotify": "\uF1BC",
  "deviantart": "\uF1BD",
  "soundcloud": "\uF1BE",
  "database": "\uF1C0",
  "file-pdf-o": "\uF1C1",
  "file-word-o": "\uF1C2",
  "file-excel-o": "\uF1C3",
  "file-powerpoint-o": "\uF1C4",
  "file-photo-o": "\uF1C5",
  "file-picture-o": "\uF1C5",
  "file-image-o": "\uF1C5",
  "file-zip-o": "\uF1C6",
  "file-archive-o": "\uF1C6",
  "file-sound-o": "\uF1C7",
  "file-audio-o": "\uF1C7",
  "file-movie-o": "\uF1C8",
  "file-video-o": "\uF1C8",
  "file-code-o": "\uF1C9",
  "vine": "\uF1CA",
  "codepen": "\uF1CB",
  "jsfiddle": "\uF1CC",
  "life-bouy": "\uF1CD",
  "life-buoy": "\uF1CD",
  "life-saver": "\uF1CD",
  "support": "\uF1CD",
  "life-ring": "\uF1CD",
  "circle-o-notch": "\uF1CE",
  "ra": "\uF1D0",
  "resistance": "\uF1D0",
  "rebel": "\uF1D0",
  "ge": "\uF1D1",
  "empire": "\uF1D1",
  "git-square": "\uF1D2",
  "git": "\uF1D3",
  "y-combinator-square": "\uF1D4",
  "yc-square": "\uF1D4",
  "hacker-news": "\uF1D4",
  "tencent-weibo": "\uF1D5",
  "qq": "\uF1D6",
  "wechat": "\uF1D7",
  "weixin": "\uF1D7",
  "send": "\uF1D8",
  "paper-plane": "\uF1D8",
  "send-o": "\uF1D9",
  "paper-plane-o": "\uF1D9",
  "history": "\uF1DA",
  "circle-thin": "\uF1DB",
  "header": "\uF1DC",
  "paragraph": "\uF1DD",
  "sliders": "\uF1DE",
  "share-alt": "\uF1E0",
  "share-alt-square": "\uF1E1",
  "bomb": "\uF1E2",
  "soccer-ball-o": "\uF1E3",
  "futbol-o": "\uF1E3",
  "tty": "\uF1E4",
  "binoculars": "\uF1E5",
  "plug": "\uF1E6",
  "slideshare": "\uF1E7",
  "twitch": "\uF1E8",
  "yelp": "\uF1E9",
  "newspaper-o": "\uF1EA",
  "wifi": "\uF1EB",
  "calculator": "\uF1EC",
  "paypal": "\uF1ED",
  "google-wallet": "\uF1EE",
  "cc-visa": "\uF1F0",
  "cc-mastercard": "\uF1F1",
  "cc-discover": "\uF1F2",
  "cc-amex": "\uF1F3",
  "cc-paypal": "\uF1F4",
  "cc-stripe": "\uF1F5",
  "bell-slash": "\uF1F6",
  "bell-slash-o": "\uF1F7",
  "trash": "\uF1F8",
  "copyright": "\uF1F9",
  "at": "\uF1FA",
  "eyedropper": "\uF1FB",
  "paint-brush": "\uF1FC",
  "birthday-cake": "\uF1FD",
  "area-chart": "\uF1FE",
  "pie-chart": "\uF200",
  "line-chart": "\uF201",
  "lastfm": "\uF202",
  "lastfm-square": "\uF203",
  "toggle-off": "\uF204",
  "toggle-on": "\uF205",
  "bicycle": "\uF206",
  "bus": "\uF207",
  "ioxhost": "\uF208",
  "angellist": "\uF209",
  "cc": "\uF20A",
  "shekel": "\uF20B",
  "sheqel": "\uF20B",
  "ils": "\uF20B",
  "meanpath": "\uF20C",
  "buysellads": "\uF20D",
  "connectdevelop": "\uF20E",
  "dashcube": "\uF210",
  "forumbee": "\uF211",
  "leanpub": "\uF212",
  "sellsy": "\uF213",
  "shirtsinbulk": "\uF214",
  "simplybuilt": "\uF215",
  "skyatlas": "\uF216",
  "cart-plus": "\uF217",
  "cart-arrow-down": "\uF218",
  "diamond": "\uF219",
  "ship": "\uF21A",
  "user-secret": "\uF21B",
  "motorcycle": "\uF21C",
  "street-view": "\uF21D",
  "heartbeat": "\uF21E",
  "venus": "\uF221",
  "mars": "\uF222",
  "mercury": "\uF223",
  "intersex": "\uF224",
  "transgender": "\uF224",
  "transgender-alt": "\uF225",
  "venus-double": "\uF226",
  "mars-double": "\uF227",
  "venus-mars": "\uF228",
  "mars-stroke": "\uF229",
  "mars-stroke-v": "\uF22A",
  "mars-stroke-h": "\uF22B",
  "neuter": "\uF22C",
  "genderless": "\uF22D",
  "facebook-official": "\uF230",
  "pinterest-p": "\uF231",
  "whatsapp": "\uF232",
  "server": "\uF233",
  "user-plus": "\uF234",
  "user-times": "\uF235",
  "hotel": "\uF236",
  "bed": "\uF236",
  "viacoin": "\uF237",
  "train": "\uF238",
  "subway": "\uF239",
  "medium": "\uF23A",
  "yc": "\uF23B",
  "y-combinator": "\uF23B",
  "optin-monster": "\uF23C",
  "opencart": "\uF23D",
  "expeditedssl": "\uF23E",
  "battery-4": "\uF240",
  "battery": "\uF240",
  "battery-full": "\uF240",
  "battery-3": "\uF241",
  "battery-three-quarters": "\uF241",
  "battery-2": "\uF242",
  "battery-half": "\uF242",
  "battery-1": "\uF243",
  "battery-quarter": "\uF243",
  "battery-0": "\uF244",
  "battery-empty": "\uF244",
  "mouse-pointer": "\uF245",
  "i-cursor": "\uF246",
  "object-group": "\uF247",
  "object-ungroup": "\uF248",
  "sticky-note": "\uF249",
  "sticky-note-o": "\uF24A",
  "cc-jcb": "\uF24B",
  "cc-diners-club": "\uF24C",
  "clone": "\uF24D",
  "balance-scale": "\uF24E",
  "hourglass-o": "\uF250",
  "hourglass-1": "\uF251",
  "hourglass-start": "\uF251",
  "hourglass-2": "\uF252",
  "hourglass-half": "\uF252",
  "hourglass-3": "\uF253",
  "hourglass-end": "\uF253",
  "hourglass": "\uF254",
  "hand-grab-o": "\uF255",
  "hand-rock-o": "\uF255",
  "hand-stop-o": "\uF256",
  "hand-paper-o": "\uF256",
  "hand-scissors-o": "\uF257",
  "hand-lizard-o": "\uF258",
  "hand-spock-o": "\uF259",
  "hand-pointer-o": "\uF25A",
  "hand-peace-o": "\uF25B",
  "trademark": "\uF25C",
  "registered": "\uF25D",
  "creative-commons": "\uF25E",
  "gg": "\uF260",
  "gg-circle": "\uF261",
  "tripadvisor": "\uF262",
  "odnoklassniki": "\uF263",
  "odnoklassniki-square": "\uF264",
  "get-pocket": "\uF265",
  "wikipedia-w": "\uF266",
  "safari": "\uF267",
  "chrome": "\uF268",
  "firefox": "\uF269",
  "opera": "\uF26A",
  "internet-explorer": "\uF26B",
  "tv": "\uF26C",
  "television": "\uF26C",
  "contao": "\uF26D",
  "500px": "\uF26E",
  "amazon": "\uF270",
  "calendar-plus-o": "\uF271",
  "calendar-minus-o": "\uF272",
  "calendar-times-o": "\uF273",
  "calendar-check-o": "\uF274",
  "industry": "\uF275",
  "map-pin": "\uF276",
  "map-signs": "\uF277",
  "map-o": "\uF278",
  "map": "\uF279",
  "commenting": "\uF27A",
  "commenting-o": "\uF27B",
  "houzz": "\uF27C",
  "vimeo": "\uF27D",
  "black-tie": "\uF27E",
  "fonticons": "\uF280",
  "reddit-alien": "\uF281",
  "edge": "\uF282",
  "credit-card-alt": "\uF283",
  "codiepie": "\uF284",
  "modx": "\uF285",
  "fort-awesome": "\uF286",
  "usb": "\uF287",
  "product-hunt": "\uF288",
  "mixcloud": "\uF289",
  "scribd": "\uF28A",
  "pause-circle": "\uF28B",
  "pause-circle-o": "\uF28C",
  "stop-circle": "\uF28D",
  "stop-circle-o": "\uF28E",
  "shopping-bag": "\uF290",
  "shopping-basket": "\uF291",
  "hashtag": "\uF292",
  "bluetooth": "\uF293",
  "bluetooth-b": "\uF294",
  "percent": "\uF295",
  "gitlab": "\uF296",
  "wpbeginner": "\uF297",
  "wpforms": "\uF298",
  "envira": "\uF299",
  "universal-access": "\uF29A",
  "wheelchair-alt": "\uF29B",
  "question-circle-o": "\uF29C",
  "blind": "\uF29D",
  "audio-description": "\uF29E",
  "volume-control-phone": "\uF2A0",
  "braille": "\uF2A1",
  "assistive-listening-systems": "\uF2A2",
  "asl-interpreting": "\uF2A3",
  "american-sign-language-interpreting": "\uF2A3",
  "deafness": "\uF2A4",
  "hard-of-hearing": "\uF2A4",
  "deaf": "\uF2A4",
  "glide": "\uF2A5",
  "glide-g": "\uF2A6",
  "signing": "\uF2A7",
  "sign-language": "\uF2A7",
  "low-vision": "\uF2A8",
  "viadeo": "\uF2A9",
  "viadeo-square": "\uF2AA",
  "snapchat": "\uF2AB",
  "snapchat-ghost": "\uF2AC",
  "snapchat-square": "\uF2AD",
  "pied-piper": "\uF2AE",
  "first-order": "\uF2B0",
  "yoast": "\uF2B1",
  "themeisle": "\uF2B2",
  "google-plus-circle": "\uF2B3",
  "google-plus-official": "\uF2B3",
  "fa": "\uF2B4",
  "font-awesome": "\uF2B4",
  "handshake-o": "\uF2B5",
  "envelope-open": "\uF2B6",
  "envelope-open-o": "\uF2B7",
  "linode": "\uF2B8",
  "address-book": "\uF2B9",
  "address-book-o": "\uF2BA",
  "vcard": "\uF2BB",
  "address-card": "\uF2BB",
  "vcard-o": "\uF2BC",
  "address-card-o": "\uF2BC",
  "user-circle": "\uF2BD",
  "user-circle-o": "\uF2BE",
  "user-o": "\uF2C0",
  "id-badge": "\uF2C1",
  "drivers-license": "\uF2C2",
  "id-card": "\uF2C2",
  "drivers-license-o": "\uF2C3",
  "id-card-o": "\uF2C3",
  "quora": "\uF2C4",
  "free-code-camp": "\uF2C5",
  "telegram": "\uF2C6",
  "thermometer-4": "\uF2C7",
  "thermometer": "\uF2C7",
  "thermometer-full": "\uF2C7",
  "thermometer-3": "\uF2C8",
  "thermometer-three-quarters": "\uF2C8",
  "thermometer-2": "\uF2C9",
  "thermometer-half": "\uF2C9",
  "thermometer-1": "\uF2CA",
  "thermometer-quarter": "\uF2CA",
  "thermometer-0": "\uF2CB",
  "thermometer-empty": "\uF2CB",
  "shower": "\uF2CC",
  "bathtub": "\uF2CD",
  "s15": "\uF2CD",
  "bath": "\uF2CD",
  "podcast": "\uF2CE",
  "window-maximize": "\uF2D0",
  "window-minimize": "\uF2D1",
  "window-restore": "\uF2D2",
  "times-rectangle": "\uF2D3",
  "window-close": "\uF2D3",
  "times-rectangle-o": "\uF2D4",
  "window-close-o": "\uF2D4",
  "bandcamp": "\uF2D5",
  "grav": "\uF2D6",
  "etsy": "\uF2D7",
  "imdb": "\uF2D8",
  "ravelry": "\uF2D9",
  "eercast": "\uF2DA",
  "microchip": "\uF2DB",
  "snowflake-o": "\uF2DC",
  "superpowers": "\uF2DD",
  "wpexplorer": "\uF2DE",
  "meetup": "\uF2E0"
};
exports.default = _default;

/***/ }),

/***/ 276:
/*!**************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-ui/lib/uni-icons/icons.js ***!
  \**************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _default = {
  "id": "2852637",
  "name": "uniui图标库",
  "font_family": "uniicons",
  "css_prefix_text": "uniui-",
  "description": "",
  "glyphs": [{
    "icon_id": "25027049",
    "name": "yanse",
    "font_class": "color",
    "unicode": "e6cf",
    "unicode_decimal": 59087
  }, {
    "icon_id": "25027048",
    "name": "wallet",
    "font_class": "wallet",
    "unicode": "e6b1",
    "unicode_decimal": 59057
  }, {
    "icon_id": "25015720",
    "name": "settings-filled",
    "font_class": "settings-filled",
    "unicode": "e6ce",
    "unicode_decimal": 59086
  }, {
    "icon_id": "25015434",
    "name": "shimingrenzheng-filled",
    "font_class": "auth-filled",
    "unicode": "e6cc",
    "unicode_decimal": 59084
  }, {
    "icon_id": "24934246",
    "name": "shop-filled",
    "font_class": "shop-filled",
    "unicode": "e6cd",
    "unicode_decimal": 59085
  }, {
    "icon_id": "24934159",
    "name": "staff-filled-01",
    "font_class": "staff-filled",
    "unicode": "e6cb",
    "unicode_decimal": 59083
  }, {
    "icon_id": "24932461",
    "name": "VIP-filled",
    "font_class": "vip-filled",
    "unicode": "e6c6",
    "unicode_decimal": 59078
  }, {
    "icon_id": "24932462",
    "name": "plus_circle_fill",
    "font_class": "plus-filled",
    "unicode": "e6c7",
    "unicode_decimal": 59079
  }, {
    "icon_id": "24932463",
    "name": "folder_add-filled",
    "font_class": "folder-add-filled",
    "unicode": "e6c8",
    "unicode_decimal": 59080
  }, {
    "icon_id": "24932464",
    "name": "yanse-filled",
    "font_class": "color-filled",
    "unicode": "e6c9",
    "unicode_decimal": 59081
  }, {
    "icon_id": "24932465",
    "name": "tune-filled",
    "font_class": "tune-filled",
    "unicode": "e6ca",
    "unicode_decimal": 59082
  }, {
    "icon_id": "24932455",
    "name": "a-rilidaka-filled",
    "font_class": "calendar-filled",
    "unicode": "e6c0",
    "unicode_decimal": 59072
  }, {
    "icon_id": "24932456",
    "name": "notification-filled",
    "font_class": "notification-filled",
    "unicode": "e6c1",
    "unicode_decimal": 59073
  }, {
    "icon_id": "24932457",
    "name": "wallet-filled",
    "font_class": "wallet-filled",
    "unicode": "e6c2",
    "unicode_decimal": 59074
  }, {
    "icon_id": "24932458",
    "name": "paihangbang-filled",
    "font_class": "medal-filled",
    "unicode": "e6c3",
    "unicode_decimal": 59075
  }, {
    "icon_id": "24932459",
    "name": "gift-filled",
    "font_class": "gift-filled",
    "unicode": "e6c4",
    "unicode_decimal": 59076
  }, {
    "icon_id": "24932460",
    "name": "fire-filled",
    "font_class": "fire-filled",
    "unicode": "e6c5",
    "unicode_decimal": 59077
  }, {
    "icon_id": "24928001",
    "name": "refreshempty",
    "font_class": "refreshempty",
    "unicode": "e6bf",
    "unicode_decimal": 59071
  }, {
    "icon_id": "24926853",
    "name": "location-ellipse",
    "font_class": "location-filled",
    "unicode": "e6af",
    "unicode_decimal": 59055
  }, {
    "icon_id": "24926735",
    "name": "person-filled",
    "font_class": "person-filled",
    "unicode": "e69d",
    "unicode_decimal": 59037
  }, {
    "icon_id": "24926703",
    "name": "personadd-filled",
    "font_class": "personadd-filled",
    "unicode": "e698",
    "unicode_decimal": 59032
  }, {
    "icon_id": "24923351",
    "name": "back",
    "font_class": "back",
    "unicode": "e6b9",
    "unicode_decimal": 59065
  }, {
    "icon_id": "24923352",
    "name": "forward",
    "font_class": "forward",
    "unicode": "e6ba",
    "unicode_decimal": 59066
  }, {
    "icon_id": "24923353",
    "name": "arrowthinright",
    "font_class": "arrow-right",
    "unicode": "e6bb",
    "unicode_decimal": 59067
  }, {
    "icon_id": "24923353",
    "name": "arrowthinright",
    "font_class": "arrowthinright",
    "unicode": "e6bb",
    "unicode_decimal": 59067
  }, {
    "icon_id": "24923354",
    "name": "arrowthinleft",
    "font_class": "arrow-left",
    "unicode": "e6bc",
    "unicode_decimal": 59068
  }, {
    "icon_id": "24923354",
    "name": "arrowthinleft",
    "font_class": "arrowthinleft",
    "unicode": "e6bc",
    "unicode_decimal": 59068
  }, {
    "icon_id": "24923355",
    "name": "arrowthinup",
    "font_class": "arrow-up",
    "unicode": "e6bd",
    "unicode_decimal": 59069
  }, {
    "icon_id": "24923355",
    "name": "arrowthinup",
    "font_class": "arrowthinup",
    "unicode": "e6bd",
    "unicode_decimal": 59069
  }, {
    "icon_id": "24923356",
    "name": "arrowthindown",
    "font_class": "arrow-down",
    "unicode": "e6be",
    "unicode_decimal": 59070
  }, {
    "icon_id": "24923356",
    "name": "arrowthindown",
    "font_class": "arrowthindown",
    "unicode": "e6be",
    "unicode_decimal": 59070
  }, {
    "icon_id": "24923349",
    "name": "arrowdown",
    "font_class": "bottom",
    "unicode": "e6b8",
    "unicode_decimal": 59064
  }, {
    "icon_id": "24923349",
    "name": "arrowdown",
    "font_class": "arrowdown",
    "unicode": "e6b8",
    "unicode_decimal": 59064
  }, {
    "icon_id": "24923346",
    "name": "arrowright",
    "font_class": "right",
    "unicode": "e6b5",
    "unicode_decimal": 59061
  }, {
    "icon_id": "24923346",
    "name": "arrowright",
    "font_class": "arrowright",
    "unicode": "e6b5",
    "unicode_decimal": 59061
  }, {
    "icon_id": "24923347",
    "name": "arrowup",
    "font_class": "top",
    "unicode": "e6b6",
    "unicode_decimal": 59062
  }, {
    "icon_id": "24923347",
    "name": "arrowup",
    "font_class": "arrowup",
    "unicode": "e6b6",
    "unicode_decimal": 59062
  }, {
    "icon_id": "24923348",
    "name": "arrowleft",
    "font_class": "left",
    "unicode": "e6b7",
    "unicode_decimal": 59063
  }, {
    "icon_id": "24923348",
    "name": "arrowleft",
    "font_class": "arrowleft",
    "unicode": "e6b7",
    "unicode_decimal": 59063
  }, {
    "icon_id": "24923334",
    "name": "eye",
    "font_class": "eye",
    "unicode": "e651",
    "unicode_decimal": 58961
  }, {
    "icon_id": "24923335",
    "name": "eye-filled",
    "font_class": "eye-filled",
    "unicode": "e66a",
    "unicode_decimal": 58986
  }, {
    "icon_id": "24923336",
    "name": "eye-slash",
    "font_class": "eye-slash",
    "unicode": "e6b3",
    "unicode_decimal": 59059
  }, {
    "icon_id": "24923337",
    "name": "eye-slash-filled",
    "font_class": "eye-slash-filled",
    "unicode": "e6b4",
    "unicode_decimal": 59060
  }, {
    "icon_id": "24923305",
    "name": "info-filled",
    "font_class": "info-filled",
    "unicode": "e649",
    "unicode_decimal": 58953
  }, {
    "icon_id": "24923299",
    "name": "reload-01",
    "font_class": "reload",
    "unicode": "e6b2",
    "unicode_decimal": 59058
  }, {
    "icon_id": "24923195",
    "name": "mic_slash_fill",
    "font_class": "micoff-filled",
    "unicode": "e6b0",
    "unicode_decimal": 59056
  }, {
    "icon_id": "24923165",
    "name": "map-pin-ellipse",
    "font_class": "map-pin-ellipse",
    "unicode": "e6ac",
    "unicode_decimal": 59052
  }, {
    "icon_id": "24923166",
    "name": "map-pin",
    "font_class": "map-pin",
    "unicode": "e6ad",
    "unicode_decimal": 59053
  }, {
    "icon_id": "24923167",
    "name": "location",
    "font_class": "location",
    "unicode": "e6ae",
    "unicode_decimal": 59054
  }, {
    "icon_id": "24923064",
    "name": "starhalf",
    "font_class": "starhalf",
    "unicode": "e683",
    "unicode_decimal": 59011
  }, {
    "icon_id": "24923065",
    "name": "star",
    "font_class": "star",
    "unicode": "e688",
    "unicode_decimal": 59016
  }, {
    "icon_id": "24923066",
    "name": "star-filled",
    "font_class": "star-filled",
    "unicode": "e68f",
    "unicode_decimal": 59023
  }, {
    "icon_id": "24899646",
    "name": "a-rilidaka",
    "font_class": "calendar",
    "unicode": "e6a0",
    "unicode_decimal": 59040
  }, {
    "icon_id": "24899647",
    "name": "fire",
    "font_class": "fire",
    "unicode": "e6a1",
    "unicode_decimal": 59041
  }, {
    "icon_id": "24899648",
    "name": "paihangbang",
    "font_class": "medal",
    "unicode": "e6a2",
    "unicode_decimal": 59042
  }, {
    "icon_id": "24899649",
    "name": "font",
    "font_class": "font",
    "unicode": "e6a3",
    "unicode_decimal": 59043
  }, {
    "icon_id": "24899650",
    "name": "gift",
    "font_class": "gift",
    "unicode": "e6a4",
    "unicode_decimal": 59044
  }, {
    "icon_id": "24899651",
    "name": "link",
    "font_class": "link",
    "unicode": "e6a5",
    "unicode_decimal": 59045
  }, {
    "icon_id": "24899652",
    "name": "notification",
    "font_class": "notification",
    "unicode": "e6a6",
    "unicode_decimal": 59046
  }, {
    "icon_id": "24899653",
    "name": "staff",
    "font_class": "staff",
    "unicode": "e6a7",
    "unicode_decimal": 59047
  }, {
    "icon_id": "24899654",
    "name": "VIP",
    "font_class": "vip",
    "unicode": "e6a8",
    "unicode_decimal": 59048
  }, {
    "icon_id": "24899655",
    "name": "folder_add",
    "font_class": "folder-add",
    "unicode": "e6a9",
    "unicode_decimal": 59049
  }, {
    "icon_id": "24899656",
    "name": "tune",
    "font_class": "tune",
    "unicode": "e6aa",
    "unicode_decimal": 59050
  }, {
    "icon_id": "24899657",
    "name": "shimingrenzheng",
    "font_class": "auth",
    "unicode": "e6ab",
    "unicode_decimal": 59051
  }, {
    "icon_id": "24899565",
    "name": "person",
    "font_class": "person",
    "unicode": "e699",
    "unicode_decimal": 59033
  }, {
    "icon_id": "24899566",
    "name": "email-filled",
    "font_class": "email-filled",
    "unicode": "e69a",
    "unicode_decimal": 59034
  }, {
    "icon_id": "24899567",
    "name": "phone-filled",
    "font_class": "phone-filled",
    "unicode": "e69b",
    "unicode_decimal": 59035
  }, {
    "icon_id": "24899568",
    "name": "phone",
    "font_class": "phone",
    "unicode": "e69c",
    "unicode_decimal": 59036
  }, {
    "icon_id": "24899570",
    "name": "email",
    "font_class": "email",
    "unicode": "e69e",
    "unicode_decimal": 59038
  }, {
    "icon_id": "24899571",
    "name": "personadd",
    "font_class": "personadd",
    "unicode": "e69f",
    "unicode_decimal": 59039
  }, {
    "icon_id": "24899558",
    "name": "chatboxes-filled",
    "font_class": "chatboxes-filled",
    "unicode": "e692",
    "unicode_decimal": 59026
  }, {
    "icon_id": "24899559",
    "name": "contact",
    "font_class": "contact",
    "unicode": "e693",
    "unicode_decimal": 59027
  }, {
    "icon_id": "24899560",
    "name": "chatbubble-filled",
    "font_class": "chatbubble-filled",
    "unicode": "e694",
    "unicode_decimal": 59028
  }, {
    "icon_id": "24899561",
    "name": "contact-filled",
    "font_class": "contact-filled",
    "unicode": "e695",
    "unicode_decimal": 59029
  }, {
    "icon_id": "24899562",
    "name": "chatboxes",
    "font_class": "chatboxes",
    "unicode": "e696",
    "unicode_decimal": 59030
  }, {
    "icon_id": "24899563",
    "name": "chatbubble",
    "font_class": "chatbubble",
    "unicode": "e697",
    "unicode_decimal": 59031
  }, {
    "icon_id": "24881290",
    "name": "upload-filled",
    "font_class": "upload-filled",
    "unicode": "e68e",
    "unicode_decimal": 59022
  }, {
    "icon_id": "24881292",
    "name": "upload",
    "font_class": "upload",
    "unicode": "e690",
    "unicode_decimal": 59024
  }, {
    "icon_id": "24881293",
    "name": "weixin",
    "font_class": "weixin",
    "unicode": "e691",
    "unicode_decimal": 59025
  }, {
    "icon_id": "24881274",
    "name": "compose",
    "font_class": "compose",
    "unicode": "e67f",
    "unicode_decimal": 59007
  }, {
    "icon_id": "24881275",
    "name": "qq",
    "font_class": "qq",
    "unicode": "e680",
    "unicode_decimal": 59008
  }, {
    "icon_id": "24881276",
    "name": "download-filled",
    "font_class": "download-filled",
    "unicode": "e681",
    "unicode_decimal": 59009
  }, {
    "icon_id": "24881277",
    "name": "pengyouquan",
    "font_class": "pyq",
    "unicode": "e682",
    "unicode_decimal": 59010
  }, {
    "icon_id": "24881279",
    "name": "sound",
    "font_class": "sound",
    "unicode": "e684",
    "unicode_decimal": 59012
  }, {
    "icon_id": "24881280",
    "name": "trash-filled",
    "font_class": "trash-filled",
    "unicode": "e685",
    "unicode_decimal": 59013
  }, {
    "icon_id": "24881281",
    "name": "sound-filled",
    "font_class": "sound-filled",
    "unicode": "e686",
    "unicode_decimal": 59014
  }, {
    "icon_id": "24881282",
    "name": "trash",
    "font_class": "trash",
    "unicode": "e687",
    "unicode_decimal": 59015
  }, {
    "icon_id": "24881284",
    "name": "videocam-filled",
    "font_class": "videocam-filled",
    "unicode": "e689",
    "unicode_decimal": 59017
  }, {
    "icon_id": "24881285",
    "name": "spinner-cycle",
    "font_class": "spinner-cycle",
    "unicode": "e68a",
    "unicode_decimal": 59018
  }, {
    "icon_id": "24881286",
    "name": "weibo",
    "font_class": "weibo",
    "unicode": "e68b",
    "unicode_decimal": 59019
  }, {
    "icon_id": "24881288",
    "name": "videocam",
    "font_class": "videocam",
    "unicode": "e68c",
    "unicode_decimal": 59020
  }, {
    "icon_id": "24881289",
    "name": "download",
    "font_class": "download",
    "unicode": "e68d",
    "unicode_decimal": 59021
  }, {
    "icon_id": "24879601",
    "name": "help",
    "font_class": "help",
    "unicode": "e679",
    "unicode_decimal": 59001
  }, {
    "icon_id": "24879602",
    "name": "navigate-filled",
    "font_class": "navigate-filled",
    "unicode": "e67a",
    "unicode_decimal": 59002
  }, {
    "icon_id": "24879603",
    "name": "plusempty",
    "font_class": "plusempty",
    "unicode": "e67b",
    "unicode_decimal": 59003
  }, {
    "icon_id": "24879604",
    "name": "smallcircle",
    "font_class": "smallcircle",
    "unicode": "e67c",
    "unicode_decimal": 59004
  }, {
    "icon_id": "24879605",
    "name": "minus-filled",
    "font_class": "minus-filled",
    "unicode": "e67d",
    "unicode_decimal": 59005
  }, {
    "icon_id": "24879606",
    "name": "micoff",
    "font_class": "micoff",
    "unicode": "e67e",
    "unicode_decimal": 59006
  }, {
    "icon_id": "24879588",
    "name": "closeempty",
    "font_class": "closeempty",
    "unicode": "e66c",
    "unicode_decimal": 58988
  }, {
    "icon_id": "24879589",
    "name": "clear",
    "font_class": "clear",
    "unicode": "e66d",
    "unicode_decimal": 58989
  }, {
    "icon_id": "24879590",
    "name": "navigate",
    "font_class": "navigate",
    "unicode": "e66e",
    "unicode_decimal": 58990
  }, {
    "icon_id": "24879591",
    "name": "minus",
    "font_class": "minus",
    "unicode": "e66f",
    "unicode_decimal": 58991
  }, {
    "icon_id": "24879592",
    "name": "image",
    "font_class": "image",
    "unicode": "e670",
    "unicode_decimal": 58992
  }, {
    "icon_id": "24879593",
    "name": "mic",
    "font_class": "mic",
    "unicode": "e671",
    "unicode_decimal": 58993
  }, {
    "icon_id": "24879594",
    "name": "paperplane",
    "font_class": "paperplane",
    "unicode": "e672",
    "unicode_decimal": 58994
  }, {
    "icon_id": "24879595",
    "name": "close",
    "font_class": "close",
    "unicode": "e673",
    "unicode_decimal": 58995
  }, {
    "icon_id": "24879596",
    "name": "help-filled",
    "font_class": "help-filled",
    "unicode": "e674",
    "unicode_decimal": 58996
  }, {
    "icon_id": "24879597",
    "name": "plus-filled",
    "font_class": "paperplane-filled",
    "unicode": "e675",
    "unicode_decimal": 58997
  }, {
    "icon_id": "24879598",
    "name": "plus",
    "font_class": "plus",
    "unicode": "e676",
    "unicode_decimal": 58998
  }, {
    "icon_id": "24879599",
    "name": "mic-filled",
    "font_class": "mic-filled",
    "unicode": "e677",
    "unicode_decimal": 58999
  }, {
    "icon_id": "24879600",
    "name": "image-filled",
    "font_class": "image-filled",
    "unicode": "e678",
    "unicode_decimal": 59000
  }, {
    "icon_id": "24855900",
    "name": "locked-filled",
    "font_class": "locked-filled",
    "unicode": "e668",
    "unicode_decimal": 58984
  }, {
    "icon_id": "24855901",
    "name": "info",
    "font_class": "info",
    "unicode": "e669",
    "unicode_decimal": 58985
  }, {
    "icon_id": "24855903",
    "name": "locked",
    "font_class": "locked",
    "unicode": "e66b",
    "unicode_decimal": 58987
  }, {
    "icon_id": "24855884",
    "name": "camera-filled",
    "font_class": "camera-filled",
    "unicode": "e658",
    "unicode_decimal": 58968
  }, {
    "icon_id": "24855885",
    "name": "chat-filled",
    "font_class": "chat-filled",
    "unicode": "e659",
    "unicode_decimal": 58969
  }, {
    "icon_id": "24855886",
    "name": "camera",
    "font_class": "camera",
    "unicode": "e65a",
    "unicode_decimal": 58970
  }, {
    "icon_id": "24855887",
    "name": "circle",
    "font_class": "circle",
    "unicode": "e65b",
    "unicode_decimal": 58971
  }, {
    "icon_id": "24855888",
    "name": "checkmarkempty",
    "font_class": "checkmarkempty",
    "unicode": "e65c",
    "unicode_decimal": 58972
  }, {
    "icon_id": "24855889",
    "name": "chat",
    "font_class": "chat",
    "unicode": "e65d",
    "unicode_decimal": 58973
  }, {
    "icon_id": "24855890",
    "name": "circle-filled",
    "font_class": "circle-filled",
    "unicode": "e65e",
    "unicode_decimal": 58974
  }, {
    "icon_id": "24855891",
    "name": "flag",
    "font_class": "flag",
    "unicode": "e65f",
    "unicode_decimal": 58975
  }, {
    "icon_id": "24855892",
    "name": "flag-filled",
    "font_class": "flag-filled",
    "unicode": "e660",
    "unicode_decimal": 58976
  }, {
    "icon_id": "24855893",
    "name": "gear-filled",
    "font_class": "gear-filled",
    "unicode": "e661",
    "unicode_decimal": 58977
  }, {
    "icon_id": "24855894",
    "name": "home",
    "font_class": "home",
    "unicode": "e662",
    "unicode_decimal": 58978
  }, {
    "icon_id": "24855895",
    "name": "home-filled",
    "font_class": "home-filled",
    "unicode": "e663",
    "unicode_decimal": 58979
  }, {
    "icon_id": "24855896",
    "name": "gear",
    "font_class": "gear",
    "unicode": "e664",
    "unicode_decimal": 58980
  }, {
    "icon_id": "24855897",
    "name": "smallcircle-filled",
    "font_class": "smallcircle-filled",
    "unicode": "e665",
    "unicode_decimal": 58981
  }, {
    "icon_id": "24855898",
    "name": "map-filled",
    "font_class": "map-filled",
    "unicode": "e666",
    "unicode_decimal": 58982
  }, {
    "icon_id": "24855899",
    "name": "map",
    "font_class": "map",
    "unicode": "e667",
    "unicode_decimal": 58983
  }, {
    "icon_id": "24855825",
    "name": "refresh-filled",
    "font_class": "refresh-filled",
    "unicode": "e656",
    "unicode_decimal": 58966
  }, {
    "icon_id": "24855826",
    "name": "refresh",
    "font_class": "refresh",
    "unicode": "e657",
    "unicode_decimal": 58967
  }, {
    "icon_id": "24855808",
    "name": "cloud-upload",
    "font_class": "cloud-upload",
    "unicode": "e645",
    "unicode_decimal": 58949
  }, {
    "icon_id": "24855809",
    "name": "cloud-download-filled",
    "font_class": "cloud-download-filled",
    "unicode": "e646",
    "unicode_decimal": 58950
  }, {
    "icon_id": "24855810",
    "name": "cloud-download",
    "font_class": "cloud-download",
    "unicode": "e647",
    "unicode_decimal": 58951
  }, {
    "icon_id": "24855811",
    "name": "cloud-upload-filled",
    "font_class": "cloud-upload-filled",
    "unicode": "e648",
    "unicode_decimal": 58952
  }, {
    "icon_id": "24855813",
    "name": "redo",
    "font_class": "redo",
    "unicode": "e64a",
    "unicode_decimal": 58954
  }, {
    "icon_id": "24855814",
    "name": "images-filled",
    "font_class": "images-filled",
    "unicode": "e64b",
    "unicode_decimal": 58955
  }, {
    "icon_id": "24855815",
    "name": "undo-filled",
    "font_class": "undo-filled",
    "unicode": "e64c",
    "unicode_decimal": 58956
  }, {
    "icon_id": "24855816",
    "name": "more",
    "font_class": "more",
    "unicode": "e64d",
    "unicode_decimal": 58957
  }, {
    "icon_id": "24855817",
    "name": "more-filled",
    "font_class": "more-filled",
    "unicode": "e64e",
    "unicode_decimal": 58958
  }, {
    "icon_id": "24855818",
    "name": "undo",
    "font_class": "undo",
    "unicode": "e64f",
    "unicode_decimal": 58959
  }, {
    "icon_id": "24855819",
    "name": "images",
    "font_class": "images",
    "unicode": "e650",
    "unicode_decimal": 58960
  }, {
    "icon_id": "24855821",
    "name": "paperclip",
    "font_class": "paperclip",
    "unicode": "e652",
    "unicode_decimal": 58962
  }, {
    "icon_id": "24855822",
    "name": "settings",
    "font_class": "settings",
    "unicode": "e653",
    "unicode_decimal": 58963
  }, {
    "icon_id": "24855823",
    "name": "search",
    "font_class": "search",
    "unicode": "e654",
    "unicode_decimal": 58964
  }, {
    "icon_id": "24855824",
    "name": "redo-filled",
    "font_class": "redo-filled",
    "unicode": "e655",
    "unicode_decimal": 58965
  }, {
    "icon_id": "24841702",
    "name": "list",
    "font_class": "list",
    "unicode": "e644",
    "unicode_decimal": 58948
  }, {
    "icon_id": "24841489",
    "name": "mail-open-filled",
    "font_class": "mail-open-filled",
    "unicode": "e63a",
    "unicode_decimal": 58938
  }, {
    "icon_id": "24841491",
    "name": "hand-thumbsdown-filled",
    "font_class": "hand-down-filled",
    "unicode": "e63c",
    "unicode_decimal": 58940
  }, {
    "icon_id": "24841492",
    "name": "hand-thumbsdown",
    "font_class": "hand-down",
    "unicode": "e63d",
    "unicode_decimal": 58941
  }, {
    "icon_id": "24841493",
    "name": "hand-thumbsup-filled",
    "font_class": "hand-up-filled",
    "unicode": "e63e",
    "unicode_decimal": 58942
  }, {
    "icon_id": "24841494",
    "name": "hand-thumbsup",
    "font_class": "hand-up",
    "unicode": "e63f",
    "unicode_decimal": 58943
  }, {
    "icon_id": "24841496",
    "name": "heart-filled",
    "font_class": "heart-filled",
    "unicode": "e641",
    "unicode_decimal": 58945
  }, {
    "icon_id": "24841498",
    "name": "mail-open",
    "font_class": "mail-open",
    "unicode": "e643",
    "unicode_decimal": 58947
  }, {
    "icon_id": "24841488",
    "name": "heart",
    "font_class": "heart",
    "unicode": "e639",
    "unicode_decimal": 58937
  }, {
    "icon_id": "24839963",
    "name": "loop",
    "font_class": "loop",
    "unicode": "e633",
    "unicode_decimal": 58931
  }, {
    "icon_id": "24839866",
    "name": "pulldown",
    "font_class": "pulldown",
    "unicode": "e632",
    "unicode_decimal": 58930
  }, {
    "icon_id": "24813798",
    "name": "scan",
    "font_class": "scan",
    "unicode": "e62a",
    "unicode_decimal": 58922
  }, {
    "icon_id": "24813786",
    "name": "bars",
    "font_class": "bars",
    "unicode": "e627",
    "unicode_decimal": 58919
  }, {
    "icon_id": "24813788",
    "name": "cart-filled",
    "font_class": "cart-filled",
    "unicode": "e629",
    "unicode_decimal": 58921
  }, {
    "icon_id": "24813790",
    "name": "checkbox",
    "font_class": "checkbox",
    "unicode": "e62b",
    "unicode_decimal": 58923
  }, {
    "icon_id": "24813791",
    "name": "checkbox-filled",
    "font_class": "checkbox-filled",
    "unicode": "e62c",
    "unicode_decimal": 58924
  }, {
    "icon_id": "24813794",
    "name": "shop",
    "font_class": "shop",
    "unicode": "e62f",
    "unicode_decimal": 58927
  }, {
    "icon_id": "24813795",
    "name": "headphones",
    "font_class": "headphones",
    "unicode": "e630",
    "unicode_decimal": 58928
  }, {
    "icon_id": "24813796",
    "name": "cart",
    "font_class": "cart",
    "unicode": "e631",
    "unicode_decimal": 58929
  }]
};
exports.default = _default;

/***/ }),

/***/ 298:
/*!**************************************************!*\
  !*** ./src/components/u-parse/libs/html2json.js ***!
  \**************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

var _wxDiscode = _interopRequireDefault(__webpack_require__(/*! ./wxDiscode */ 299));

var _htmlparser = _interopRequireDefault(__webpack_require__(/*! ./htmlparser */ 300));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

/**
 * html2Json 改造来自: https://github.com/Jxck/html2json
 *
 *
 * author: Di (微信小程序开发工程师)
 * organization: WeAppDev(微信小程序开发论坛)(http://weappdev.com)
 *               垂直微信小程序开发交流社区
 *
 * github地址: https://github.com/icindy/wxParse
 *
 * for: 微信小程序富文本解析
 * detail : http://weappdev.com/t/wxparse-alpha0-1-html-markdown/184
 */
function makeMap(str) {
  var obj = {};
  var items = str.split(',');

  for (var i = 0; i < items.length; i += 1) {
    obj[items[i]] = true;
  }

  return obj;
} // Block Elements - HTML 5


var block = makeMap('br,code,address,article,applet,aside,audio,blockquote,button,canvas,center,dd,del,dir,div,dl,dt,fieldset,figcaption,figure,footer,form,frameset,h1,h2,h3,h4,h5,h6,header,hgroup,hr,iframe,ins,isindex,li,map,menu,noframes,noscript,object,ol,output,p,pre,section,script,table,tbody,td,tfoot,th,thead,tr,ul,video'); // Inline Elements - HTML 5

var inline = makeMap('a,abbr,acronym,applet,b,basefont,bdo,big,button,cite,del,dfn,em,font,i,iframe,img,input,ins,kbd,label,map,object,q,s,samp,script,select,small,span,strike,strong,sub,sup,textarea,tt,u,var'); // Elements that you can, intentionally, leave open
// (and which close themselves)

var closeSelf = makeMap('colgroup,dd,dt,li,options,p,td,tfoot,th,thead,tr');

function removeDOCTYPE(html) {
  var isDocument = /<body.*>([^]*)<\/body>/.test(html);
  return isDocument ? RegExp.$1 : html;
}

function trimHtml(html) {
  return html.replace(/<!--.*?-->/gi, '').replace(/\/\*.*?\*\//gi, '').replace(/[ ]+</gi, '<').replace(/<script[^]*<\/script>/gi, '').replace(/<style[^]*<\/style>/gi, '');
}

function getScreenInfo() {
  var screen = {};
  wx.getSystemInfo({
    success: function success(res) {
      screen.width = res.windowWidth;
      screen.height = res.windowHeight;
    }
  });
  return screen;
}

function html2json(html, customHandler, imageProp, host) {
  // 处理字符串
  html = removeDOCTYPE(html);
  html = trimHtml(html);
  html = _wxDiscode.default.strDiscode(html); // 生成node节点

  var bufArray = [];
  var results = {
    nodes: [],
    imageUrls: []
  };
  var screen = getScreenInfo();

  function Node(tag) {
    this.node = 'element';
    this.tag = tag;
    this.$screen = screen;
  }

  (0, _htmlparser.default)(html, {
    start: function start(tag, attrs, unary) {
      // node for this element
      var node = new Node(tag);

      if (bufArray.length !== 0) {
        var parent = bufArray[0];

        if (parent.nodes === undefined) {
          parent.nodes = [];
        }
      }

      if (block[tag]) {
        node.tagType = 'block';
      } else if (inline[tag]) {
        node.tagType = 'inline';
      } else if (closeSelf[tag]) {
        node.tagType = 'closeSelf';
      }

      node.attr = attrs.reduce(function (pre, attr) {
        var name = attr.name;
        var value = attr.value;

        if (name === 'class') {
          node.classStr = value;
        } // has multi attibutes
        // make it array of attribute


        if (name === 'style') {
          node.styleStr = value;
        }

        if (value.match(/ /)) {
          value = value.split(' ');
        } // if attr already exists
        // merge it


        if (pre[name]) {
          if (Array.isArray(pre[name])) {
            // already array, push to last
            pre[name].push(value);
          } else {
            // single value, make it array
            pre[name] = [pre[name], value];
          }
        } else {
          // not exist, put it
          pre[name] = value;
        }

        return pre;
      }, {}); // 优化样式相关属性

      if (node.classStr) {
        node.classStr += " ".concat(node.tag);
      } else {
        node.classStr = node.tag;
      }

      if (node.tagType === 'inline') {
        node.classStr += ' inline';
      } // 对img添加额外数据


      if (node.tag === 'img') {
        var imgUrl = node.attr.src;
        imgUrl = _wxDiscode.default.urlToHttpUrl(imgUrl, imageProp.domain);
        Object.assign(node.attr, imageProp, {
          src: imgUrl || ''
        });

        if (imgUrl) {
          results.imageUrls.push(imgUrl);
        }
      } // 处理a标签属性


      if (node.tag === 'a') {
        node.attr.href = node.attr.href || '';
      } // 处理font标签样式属性


      if (node.tag === 'font') {
        var fontSize = ['x-small', 'small', 'medium', 'large', 'x-large', 'xx-large', '-webkit-xxx-large'];
        var styleAttrs = {
          color: 'color',
          face: 'font-family',
          size: 'font-size'
        };
        if (!node.styleStr) node.styleStr = '';
        Object.keys(styleAttrs).forEach(function (key) {
          if (node.attr[key]) {
            var value = key === 'size' ? fontSize[node.attr[key] - 1] : node.attr[key];
            node.styleStr += "".concat(styleAttrs[key], ": ").concat(value, ";");
          }
        });
      } // 临时记录source资源


      if (node.tag === 'source') {
        results.source = node.attr.src;
      }

      if (customHandler.start) {
        customHandler.start(node, results);
      }

      if (unary) {
        // if this tag doesn't have end tag
        // like <img src="hoge.png"/>
        // add to parents
        var _parent = bufArray[0] || results;

        if (_parent.nodes === undefined) {
          _parent.nodes = [];
        }

        _parent.nodes.push(node);
      } else {
        bufArray.unshift(node);
      }
    },
    end: function end(tag) {
      // merge into parent tag
      var node = bufArray.shift();

      if (node.tag !== tag) {
        console.error('invalid state: mismatch end tag');
      } // 当有缓存source资源时于于video补上src资源


      if (node.tag === 'video' && results.source) {
        node.attr.src = results.source;
        delete results.source;
      }

      if (customHandler.end) {
        customHandler.end(node, results);
      }

      if (bufArray.length === 0) {
        results.nodes.push(node);
      } else {
        var parent = bufArray[0];

        if (!parent.nodes) {
          parent.nodes = [];
        }

        parent.nodes.push(node);
      }
    },
    chars: function chars(text) {
      if (!text.trim()) return;
      var node = {
        node: 'text',
        text: text
      };

      if (customHandler.chars) {
        customHandler.chars(node, results);
      }

      if (bufArray.length === 0) {
        results.nodes.push(node);
      } else {
        var parent = bufArray[0];

        if (parent.nodes === undefined) {
          parent.nodes = [];
        }

        parent.nodes.push(node);
      }
    }
  });
  return results;
}

var _default = html2json;
exports.default = _default;

/***/ }),

/***/ 299:
/*!**************************************************!*\
  !*** ./src/components/u-parse/libs/wxDiscode.js ***!
  \**************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

// HTML 支持的数学符号
function strNumDiscode(str) {
  str = str.replace(/&forall;/g, '∀');
  str = str.replace(/&part;/g, '∂');
  str = str.replace(/&exist;/g, '∃');
  str = str.replace(/&empty;/g, '∅');
  str = str.replace(/&nabla;/g, '∇');
  str = str.replace(/&isin;/g, '∈');
  str = str.replace(/&notin;/g, '∉');
  str = str.replace(/&ni;/g, '∋');
  str = str.replace(/&prod;/g, '∏');
  str = str.replace(/&sum;/g, '∑');
  str = str.replace(/&minus;/g, '−');
  str = str.replace(/&lowast;/g, '∗');
  str = str.replace(/&radic;/g, '√');
  str = str.replace(/&prop;/g, '∝');
  str = str.replace(/&infin;/g, '∞');
  str = str.replace(/&ang;/g, '∠');
  str = str.replace(/&and;/g, '∧');
  str = str.replace(/&or;/g, '∨');
  str = str.replace(/&cap;/g, '∩');
  str = str.replace(/&cup;/g, '∪');
  str = str.replace(/&int;/g, '∫');
  str = str.replace(/&there4;/g, '∴');
  str = str.replace(/&sim;/g, '∼');
  str = str.replace(/&cong;/g, '≅');
  str = str.replace(/&asymp;/g, '≈');
  str = str.replace(/&ne;/g, '≠');
  str = str.replace(/&le;/g, '≤');
  str = str.replace(/&ge;/g, '≥');
  str = str.replace(/&sub;/g, '⊂');
  str = str.replace(/&sup;/g, '⊃');
  str = str.replace(/&nsub;/g, '⊄');
  str = str.replace(/&sube;/g, '⊆');
  str = str.replace(/&supe;/g, '⊇');
  str = str.replace(/&oplus;/g, '⊕');
  str = str.replace(/&otimes;/g, '⊗');
  str = str.replace(/&perp;/g, '⊥');
  str = str.replace(/&sdot;/g, '⋅');
  return str;
} // HTML 支持的希腊字母


function strGreeceDiscode(str) {
  str = str.replace(/&Alpha;/g, 'Α');
  str = str.replace(/&Beta;/g, 'Β');
  str = str.replace(/&Gamma;/g, 'Γ');
  str = str.replace(/&Delta;/g, 'Δ');
  str = str.replace(/&Epsilon;/g, 'Ε');
  str = str.replace(/&Zeta;/g, 'Ζ');
  str = str.replace(/&Eta;/g, 'Η');
  str = str.replace(/&Theta;/g, 'Θ');
  str = str.replace(/&Iota;/g, 'Ι');
  str = str.replace(/&Kappa;/g, 'Κ');
  str = str.replace(/&Lambda;/g, 'Λ');
  str = str.replace(/&Mu;/g, 'Μ');
  str = str.replace(/&Nu;/g, 'Ν');
  str = str.replace(/&Xi;/g, 'Ν');
  str = str.replace(/&Omicron;/g, 'Ο');
  str = str.replace(/&Pi;/g, 'Π');
  str = str.replace(/&Rho;/g, 'Ρ');
  str = str.replace(/&Sigma;/g, 'Σ');
  str = str.replace(/&Tau;/g, 'Τ');
  str = str.replace(/&Upsilon;/g, 'Υ');
  str = str.replace(/&Phi;/g, 'Φ');
  str = str.replace(/&Chi;/g, 'Χ');
  str = str.replace(/&Psi;/g, 'Ψ');
  str = str.replace(/&Omega;/g, 'Ω');
  str = str.replace(/&alpha;/g, 'α');
  str = str.replace(/&beta;/g, 'β');
  str = str.replace(/&gamma;/g, 'γ');
  str = str.replace(/&delta;/g, 'δ');
  str = str.replace(/&epsilon;/g, 'ε');
  str = str.replace(/&zeta;/g, 'ζ');
  str = str.replace(/&eta;/g, 'η');
  str = str.replace(/&theta;/g, 'θ');
  str = str.replace(/&iota;/g, 'ι');
  str = str.replace(/&kappa;/g, 'κ');
  str = str.replace(/&lambda;/g, 'λ');
  str = str.replace(/&mu;/g, 'μ');
  str = str.replace(/&nu;/g, 'ν');
  str = str.replace(/&xi;/g, 'ξ');
  str = str.replace(/&omicron;/g, 'ο');
  str = str.replace(/&pi;/g, 'π');
  str = str.replace(/&rho;/g, 'ρ');
  str = str.replace(/&sigmaf;/g, 'ς');
  str = str.replace(/&sigma;/g, 'σ');
  str = str.replace(/&tau;/g, 'τ');
  str = str.replace(/&upsilon;/g, 'υ');
  str = str.replace(/&phi;/g, 'φ');
  str = str.replace(/&chi;/g, 'χ');
  str = str.replace(/&psi;/g, 'ψ');
  str = str.replace(/&omega;/g, 'ω');
  str = str.replace(/&thetasym;/g, 'ϑ');
  str = str.replace(/&upsih;/g, 'ϒ');
  str = str.replace(/&piv;/g, 'ϖ');
  str = str.replace(/&middot;/g, '·');
  return str;
}

function strcharacterDiscode(str) {
  // 加入常用解析
  str = str.replace(/&nbsp;/g, ' ');
  str = str.replace(/&ensp;/g, ' ');
  str = str.replace(/&emsp;/g, '　');
  str = str.replace(/&quot;/g, "'");
  str = str.replace(/&amp;/g, '&');
  str = str.replace(/&lt;/g, '<');
  str = str.replace(/&gt;/g, '>');
  str = str.replace(/&#8226;/g, '•');
  return str;
} // HTML 支持的其他实体


function strOtherDiscode(str) {
  str = str.replace(/&OElig;/g, 'Œ');
  str = str.replace(/&oelig;/g, 'œ');
  str = str.replace(/&Scaron;/g, 'Š');
  str = str.replace(/&scaron;/g, 'š');
  str = str.replace(/&Yuml;/g, 'Ÿ');
  str = str.replace(/&fnof;/g, 'ƒ');
  str = str.replace(/&circ;/g, 'ˆ');
  str = str.replace(/&tilde;/g, '˜');
  str = str.replace(/&ensp;/g, '');
  str = str.replace(/&emsp;/g, '');
  str = str.replace(/&thinsp;/g, '');
  str = str.replace(/&zwnj;/g, '');
  str = str.replace(/&zwj;/g, '');
  str = str.replace(/&lrm;/g, '');
  str = str.replace(/&rlm;/g, '');
  str = str.replace(/&ndash;/g, '–');
  str = str.replace(/&mdash;/g, '—');
  str = str.replace(/&lsquo;/g, '‘');
  str = str.replace(/&rsquo;/g, '’');
  str = str.replace(/&sbquo;/g, '‚');
  str = str.replace(/&ldquo;/g, '“');
  str = str.replace(/&rdquo;/g, '”');
  str = str.replace(/&bdquo;/g, '„');
  str = str.replace(/&dagger;/g, '†');
  str = str.replace(/&Dagger;/g, '‡');
  str = str.replace(/&bull;/g, '•');
  str = str.replace(/&hellip;/g, '…');
  str = str.replace(/&permil;/g, '‰');
  str = str.replace(/&prime;/g, '′');
  str = str.replace(/&Prime;/g, '″');
  str = str.replace(/&lsaquo;/g, '‹');
  str = str.replace(/&rsaquo;/g, '›');
  str = str.replace(/&oline;/g, '‾');
  str = str.replace(/&euro;/g, '€');
  str = str.replace(/&trade;/g, '™');
  str = str.replace(/&larr;/g, '←');
  str = str.replace(/&uarr;/g, '↑');
  str = str.replace(/&rarr;/g, '→');
  str = str.replace(/&darr;/g, '↓');
  str = str.replace(/&harr;/g, '↔');
  str = str.replace(/&crarr;/g, '↵');
  str = str.replace(/&lceil;/g, '⌈');
  str = str.replace(/&rceil;/g, '⌉');
  str = str.replace(/&lfloor;/g, '⌊');
  str = str.replace(/&rfloor;/g, '⌋');
  str = str.replace(/&loz;/g, '◊');
  str = str.replace(/&spades;/g, '♠');
  str = str.replace(/&clubs;/g, '♣');
  str = str.replace(/&hearts;/g, '♥');
  str = str.replace(/&diams;/g, '♦');
  str = str.replace(/&#39;/g, "'");
  return str;
}

function strDiscode(str) {
  str = strNumDiscode(str);
  str = strGreeceDiscode(str);
  str = strcharacterDiscode(str);
  str = strOtherDiscode(str);
  return str;
}

function urlToHttpUrl(url, domain) {
  if (/^\/\//.test(url)) {
    return "https:".concat(url);
  } else if (/^\//.test(url)) {
    return "https://".concat(domain).concat(url);
  }

  return url;
}

var _default = {
  strDiscode: strDiscode,
  urlToHttpUrl: urlToHttpUrl
};
exports.default = _default;

/***/ }),

/***/ 3:
/*!******************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/mp-vue/dist/mp.runtime.esm.js ***!
  \******************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* WEBPACK VAR INJECTION */(function(global) {/*!
 * Vue.js v2.6.11
 * (c) 2014-2021 Evan You
 * Released under the MIT License.
 */
/*  */

var emptyObject = Object.freeze({});

// These helpers produce better VM code in JS engines due to their
// explicitness and function inlining.
function isUndef (v) {
  return v === undefined || v === null
}

function isDef (v) {
  return v !== undefined && v !== null
}

function isTrue (v) {
  return v === true
}

function isFalse (v) {
  return v === false
}

/**
 * Check if value is primitive.
 */
function isPrimitive (value) {
  return (
    typeof value === 'string' ||
    typeof value === 'number' ||
    // $flow-disable-line
    typeof value === 'symbol' ||
    typeof value === 'boolean'
  )
}

/**
 * Quick object check - this is primarily used to tell
 * Objects from primitive values when we know the value
 * is a JSON-compliant type.
 */
function isObject (obj) {
  return obj !== null && typeof obj === 'object'
}

/**
 * Get the raw type string of a value, e.g., [object Object].
 */
var _toString = Object.prototype.toString;

function toRawType (value) {
  return _toString.call(value).slice(8, -1)
}

/**
 * Strict object type check. Only returns true
 * for plain JavaScript objects.
 */
function isPlainObject (obj) {
  return _toString.call(obj) === '[object Object]'
}

function isRegExp (v) {
  return _toString.call(v) === '[object RegExp]'
}

/**
 * Check if val is a valid array index.
 */
function isValidArrayIndex (val) {
  var n = parseFloat(String(val));
  return n >= 0 && Math.floor(n) === n && isFinite(val)
}

function isPromise (val) {
  return (
    isDef(val) &&
    typeof val.then === 'function' &&
    typeof val.catch === 'function'
  )
}

/**
 * Convert a value to a string that is actually rendered.
 */
function toString (val) {
  return val == null
    ? ''
    : Array.isArray(val) || (isPlainObject(val) && val.toString === _toString)
      ? JSON.stringify(val, null, 2)
      : String(val)
}

/**
 * Convert an input value to a number for persistence.
 * If the conversion fails, return original string.
 */
function toNumber (val) {
  var n = parseFloat(val);
  return isNaN(n) ? val : n
}

/**
 * Make a map and return a function for checking if a key
 * is in that map.
 */
function makeMap (
  str,
  expectsLowerCase
) {
  var map = Object.create(null);
  var list = str.split(',');
  for (var i = 0; i < list.length; i++) {
    map[list[i]] = true;
  }
  return expectsLowerCase
    ? function (val) { return map[val.toLowerCase()]; }
    : function (val) { return map[val]; }
}

/**
 * Check if a tag is a built-in tag.
 */
var isBuiltInTag = makeMap('slot,component', true);

/**
 * Check if an attribute is a reserved attribute.
 */
var isReservedAttribute = makeMap('key,ref,slot,slot-scope,is');

/**
 * Remove an item from an array.
 */
function remove (arr, item) {
  if (arr.length) {
    var index = arr.indexOf(item);
    if (index > -1) {
      return arr.splice(index, 1)
    }
  }
}

/**
 * Check whether an object has the property.
 */
var hasOwnProperty = Object.prototype.hasOwnProperty;
function hasOwn (obj, key) {
  return hasOwnProperty.call(obj, key)
}

/**
 * Create a cached version of a pure function.
 */
function cached (fn) {
  var cache = Object.create(null);
  return (function cachedFn (str) {
    var hit = cache[str];
    return hit || (cache[str] = fn(str))
  })
}

/**
 * Camelize a hyphen-delimited string.
 */
var camelizeRE = /-(\w)/g;
var camelize = cached(function (str) {
  return str.replace(camelizeRE, function (_, c) { return c ? c.toUpperCase() : ''; })
});

/**
 * Capitalize a string.
 */
var capitalize = cached(function (str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
});

/**
 * Hyphenate a camelCase string.
 */
var hyphenateRE = /\B([A-Z])/g;
var hyphenate = cached(function (str) {
  return str.replace(hyphenateRE, '-$1').toLowerCase()
});

/**
 * Simple bind polyfill for environments that do not support it,
 * e.g., PhantomJS 1.x. Technically, we don't need this anymore
 * since native bind is now performant enough in most browsers.
 * But removing it would mean breaking code that was able to run in
 * PhantomJS 1.x, so this must be kept for backward compatibility.
 */

/* istanbul ignore next */
function polyfillBind (fn, ctx) {
  function boundFn (a) {
    var l = arguments.length;
    return l
      ? l > 1
        ? fn.apply(ctx, arguments)
        : fn.call(ctx, a)
      : fn.call(ctx)
  }

  boundFn._length = fn.length;
  return boundFn
}

function nativeBind (fn, ctx) {
  return fn.bind(ctx)
}

var bind = Function.prototype.bind
  ? nativeBind
  : polyfillBind;

/**
 * Convert an Array-like object to a real Array.
 */
function toArray (list, start) {
  start = start || 0;
  var i = list.length - start;
  var ret = new Array(i);
  while (i--) {
    ret[i] = list[i + start];
  }
  return ret
}

/**
 * Mix properties into target object.
 */
function extend (to, _from) {
  for (var key in _from) {
    to[key] = _from[key];
  }
  return to
}

/**
 * Merge an Array of Objects into a single Object.
 */
function toObject (arr) {
  var res = {};
  for (var i = 0; i < arr.length; i++) {
    if (arr[i]) {
      extend(res, arr[i]);
    }
  }
  return res
}

/* eslint-disable no-unused-vars */

/**
 * Perform no operation.
 * Stubbing args to make Flow happy without leaving useless transpiled code
 * with ...rest (https://flow.org/blog/2017/05/07/Strict-Function-Call-Arity/).
 */
function noop (a, b, c) {}

/**
 * Always return false.
 */
var no = function (a, b, c) { return false; };

/* eslint-enable no-unused-vars */

/**
 * Return the same value.
 */
var identity = function (_) { return _; };

/**
 * Check if two values are loosely equal - that is,
 * if they are plain objects, do they have the same shape?
 */
function looseEqual (a, b) {
  if (a === b) { return true }
  var isObjectA = isObject(a);
  var isObjectB = isObject(b);
  if (isObjectA && isObjectB) {
    try {
      var isArrayA = Array.isArray(a);
      var isArrayB = Array.isArray(b);
      if (isArrayA && isArrayB) {
        return a.length === b.length && a.every(function (e, i) {
          return looseEqual(e, b[i])
        })
      } else if (a instanceof Date && b instanceof Date) {
        return a.getTime() === b.getTime()
      } else if (!isArrayA && !isArrayB) {
        var keysA = Object.keys(a);
        var keysB = Object.keys(b);
        return keysA.length === keysB.length && keysA.every(function (key) {
          return looseEqual(a[key], b[key])
        })
      } else {
        /* istanbul ignore next */
        return false
      }
    } catch (e) {
      /* istanbul ignore next */
      return false
    }
  } else if (!isObjectA && !isObjectB) {
    return String(a) === String(b)
  } else {
    return false
  }
}

/**
 * Return the first index at which a loosely equal value can be
 * found in the array (if value is a plain object, the array must
 * contain an object of the same shape), or -1 if it is not present.
 */
function looseIndexOf (arr, val) {
  for (var i = 0; i < arr.length; i++) {
    if (looseEqual(arr[i], val)) { return i }
  }
  return -1
}

/**
 * Ensure a function is called only once.
 */
function once (fn) {
  var called = false;
  return function () {
    if (!called) {
      called = true;
      fn.apply(this, arguments);
    }
  }
}

var ASSET_TYPES = [
  'component',
  'directive',
  'filter'
];

var LIFECYCLE_HOOKS = [
  'beforeCreate',
  'created',
  'beforeMount',
  'mounted',
  'beforeUpdate',
  'updated',
  'beforeDestroy',
  'destroyed',
  'activated',
  'deactivated',
  'errorCaptured',
  'serverPrefetch'
];

/*  */



var config = ({
  /**
   * Option merge strategies (used in core/util/options)
   */
  // $flow-disable-line
  optionMergeStrategies: Object.create(null),

  /**
   * Whether to suppress warnings.
   */
  silent: false,

  /**
   * Show production mode tip message on boot?
   */
  productionTip: "development" !== 'production',

  /**
   * Whether to enable devtools
   */
  devtools: "development" !== 'production',

  /**
   * Whether to record perf
   */
  performance: false,

  /**
   * Error handler for watcher errors
   */
  errorHandler: null,

  /**
   * Warn handler for watcher warns
   */
  warnHandler: null,

  /**
   * Ignore certain custom elements
   */
  ignoredElements: [],

  /**
   * Custom user key aliases for v-on
   */
  // $flow-disable-line
  keyCodes: Object.create(null),

  /**
   * Check if a tag is reserved so that it cannot be registered as a
   * component. This is platform-dependent and may be overwritten.
   */
  isReservedTag: no,

  /**
   * Check if an attribute is reserved so that it cannot be used as a component
   * prop. This is platform-dependent and may be overwritten.
   */
  isReservedAttr: no,

  /**
   * Check if a tag is an unknown element.
   * Platform-dependent.
   */
  isUnknownElement: no,

  /**
   * Get the namespace of an element
   */
  getTagNamespace: noop,

  /**
   * Parse the real tag name for the specific platform.
   */
  parsePlatformTagName: identity,

  /**
   * Check if an attribute must be bound using property, e.g. value
   * Platform-dependent.
   */
  mustUseProp: no,

  /**
   * Perform updates asynchronously. Intended to be used by Vue Test Utils
   * This will significantly reduce performance if set to false.
   */
  async: true,

  /**
   * Exposed for legacy reasons
   */
  _lifecycleHooks: LIFECYCLE_HOOKS
});

/*  */

/**
 * unicode letters used for parsing html tags, component names and property paths.
 * using https://www.w3.org/TR/html53/semantics-scripting.html#potentialcustomelementname
 * skipping \u10000-\uEFFFF due to it freezing up PhantomJS
 */
var unicodeRegExp = /a-zA-Z\u00B7\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u037D\u037F-\u1FFF\u200C-\u200D\u203F-\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD/;

/**
 * Check if a string starts with $ or _
 */
function isReserved (str) {
  var c = (str + '').charCodeAt(0);
  return c === 0x24 || c === 0x5F
}

/**
 * Define a property.
 */
function def (obj, key, val, enumerable) {
  Object.defineProperty(obj, key, {
    value: val,
    enumerable: !!enumerable,
    writable: true,
    configurable: true
  });
}

/**
 * Parse simple path.
 */
var bailRE = new RegExp(("[^" + (unicodeRegExp.source) + ".$_\\d]"));
function parsePath (path) {
  if (bailRE.test(path)) {
    return
  }
  var segments = path.split('.');
  return function (obj) {
    for (var i = 0; i < segments.length; i++) {
      if (!obj) { return }
      obj = obj[segments[i]];
    }
    return obj
  }
}

/*  */

// can we use __proto__?
var hasProto = '__proto__' in {};

// Browser environment sniffing
var inBrowser = typeof window !== 'undefined';
var inWeex = typeof WXEnvironment !== 'undefined' && !!WXEnvironment.platform;
var weexPlatform = inWeex && WXEnvironment.platform.toLowerCase();
var UA = inBrowser && window.navigator.userAgent.toLowerCase();
var isIE = UA && /msie|trident/.test(UA);
var isIE9 = UA && UA.indexOf('msie 9.0') > 0;
var isEdge = UA && UA.indexOf('edge/') > 0;
var isAndroid = (UA && UA.indexOf('android') > 0) || (weexPlatform === 'android');
var isIOS = (UA && /iphone|ipad|ipod|ios/.test(UA)) || (weexPlatform === 'ios');
var isChrome = UA && /chrome\/\d+/.test(UA) && !isEdge;
var isPhantomJS = UA && /phantomjs/.test(UA);
var isFF = UA && UA.match(/firefox\/(\d+)/);

// Firefox has a "watch" function on Object.prototype...
var nativeWatch = ({}).watch;
if (inBrowser) {
  try {
    var opts = {};
    Object.defineProperty(opts, 'passive', ({
      get: function get () {
      }
    })); // https://github.com/facebook/flow/issues/285
    window.addEventListener('test-passive', null, opts);
  } catch (e) {}
}

// this needs to be lazy-evaled because vue may be required before
// vue-server-renderer can set VUE_ENV
var _isServer;
var isServerRendering = function () {
  if (_isServer === undefined) {
    /* istanbul ignore if */
    if (!inBrowser && !inWeex && typeof global !== 'undefined') {
      // detect presence of vue-server-renderer and avoid
      // Webpack shimming the process
      _isServer = global['process'] && global['process'].env.VUE_ENV === 'server';
    } else {
      _isServer = false;
    }
  }
  return _isServer
};

// detect devtools
var devtools = inBrowser && window.__VUE_DEVTOOLS_GLOBAL_HOOK__;

/* istanbul ignore next */
function isNative (Ctor) {
  return typeof Ctor === 'function' && /native code/.test(Ctor.toString())
}

var hasSymbol =
  typeof Symbol !== 'undefined' && isNative(Symbol) &&
  typeof Reflect !== 'undefined' && isNative(Reflect.ownKeys);

var _Set;
/* istanbul ignore if */ // $flow-disable-line
if (typeof Set !== 'undefined' && isNative(Set)) {
  // use native Set when available.
  _Set = Set;
} else {
  // a non-standard Set polyfill that only works with primitive keys.
  _Set = /*@__PURE__*/(function () {
    function Set () {
      this.set = Object.create(null);
    }
    Set.prototype.has = function has (key) {
      return this.set[key] === true
    };
    Set.prototype.add = function add (key) {
      this.set[key] = true;
    };
    Set.prototype.clear = function clear () {
      this.set = Object.create(null);
    };

    return Set;
  }());
}

/*  */

var warn = noop;
var tip = noop;
var generateComponentTrace = (noop); // work around flow check
var formatComponentName = (noop);

if (true) {
  var hasConsole = typeof console !== 'undefined';
  var classifyRE = /(?:^|[-_])(\w)/g;
  var classify = function (str) { return str
    .replace(classifyRE, function (c) { return c.toUpperCase(); })
    .replace(/[-_]/g, ''); };

  warn = function (msg, vm) {
    var trace = vm ? generateComponentTrace(vm) : '';

    if (config.warnHandler) {
      config.warnHandler.call(null, msg, vm, trace);
    } else if (hasConsole && (!config.silent)) {
      console.error(("[Vue warn]: " + msg + trace));
    }
  };

  tip = function (msg, vm) {
    if (hasConsole && (!config.silent)) {
      console.warn("[Vue tip]: " + msg + (
        vm ? generateComponentTrace(vm) : ''
      ));
    }
  };

  formatComponentName = function (vm, includeFile) {
    if (vm.$root === vm) {
      if (vm.$options && vm.$options.__file) { // fixed by xxxxxx
        return ('') + vm.$options.__file
      }
      return '<Root>'
    }
    var options = typeof vm === 'function' && vm.cid != null
      ? vm.options
      : vm._isVue
        ? vm.$options || vm.constructor.options
        : vm;
    var name = options.name || options._componentTag;
    var file = options.__file;
    if (!name && file) {
      var match = file.match(/([^/\\]+)\.vue$/);
      name = match && match[1];
    }

    return (
      (name ? ("<" + (classify(name)) + ">") : "<Anonymous>") +
      (file && includeFile !== false ? (" at " + file) : '')
    )
  };

  var repeat = function (str, n) {
    var res = '';
    while (n) {
      if (n % 2 === 1) { res += str; }
      if (n > 1) { str += str; }
      n >>= 1;
    }
    return res
  };

  generateComponentTrace = function (vm) {
    if (vm._isVue && vm.$parent) {
      var tree = [];
      var currentRecursiveSequence = 0;
      while (vm && vm.$options.name !== 'PageBody') {
        if (tree.length > 0) {
          var last = tree[tree.length - 1];
          if (last.constructor === vm.constructor) {
            currentRecursiveSequence++;
            vm = vm.$parent;
            continue
          } else if (currentRecursiveSequence > 0) {
            tree[tree.length - 1] = [last, currentRecursiveSequence];
            currentRecursiveSequence = 0;
          }
        }
        !vm.$options.isReserved && tree.push(vm);
        vm = vm.$parent;
      }
      return '\n\nfound in\n\n' + tree
        .map(function (vm, i) { return ("" + (i === 0 ? '---> ' : repeat(' ', 5 + i * 2)) + (Array.isArray(vm)
            ? ((formatComponentName(vm[0])) + "... (" + (vm[1]) + " recursive calls)")
            : formatComponentName(vm))); })
        .join('\n')
    } else {
      return ("\n\n(found in " + (formatComponentName(vm)) + ")")
    }
  };
}

/*  */

var uid = 0;

/**
 * A dep is an observable that can have multiple
 * directives subscribing to it.
 */
var Dep = function Dep () {
  this.id = uid++;
  this.subs = [];
};

Dep.prototype.addSub = function addSub (sub) {
  this.subs.push(sub);
};

Dep.prototype.removeSub = function removeSub (sub) {
  remove(this.subs, sub);
};

Dep.prototype.depend = function depend () {
  if (Dep.SharedObject.target) {
    Dep.SharedObject.target.addDep(this);
  }
};

Dep.prototype.notify = function notify () {
  // stabilize the subscriber list first
  var subs = this.subs.slice();
  if ( true && !config.async) {
    // subs aren't sorted in scheduler if not running async
    // we need to sort them now to make sure they fire in correct
    // order
    subs.sort(function (a, b) { return a.id - b.id; });
  }
  for (var i = 0, l = subs.length; i < l; i++) {
    subs[i].update();
  }
};

// The current target watcher being evaluated.
// This is globally unique because only one watcher
// can be evaluated at a time.
// fixed by xxxxxx (nvue shared vuex)
/* eslint-disable no-undef */
Dep.SharedObject = {};
Dep.SharedObject.target = null;
Dep.SharedObject.targetStack = [];

function pushTarget (target) {
  Dep.SharedObject.targetStack.push(target);
  Dep.SharedObject.target = target;
  Dep.target = target;
}

function popTarget () {
  Dep.SharedObject.targetStack.pop();
  Dep.SharedObject.target = Dep.SharedObject.targetStack[Dep.SharedObject.targetStack.length - 1];
  Dep.target = Dep.SharedObject.target;
}

/*  */

var VNode = function VNode (
  tag,
  data,
  children,
  text,
  elm,
  context,
  componentOptions,
  asyncFactory
) {
  this.tag = tag;
  this.data = data;
  this.children = children;
  this.text = text;
  this.elm = elm;
  this.ns = undefined;
  this.context = context;
  this.fnContext = undefined;
  this.fnOptions = undefined;
  this.fnScopeId = undefined;
  this.key = data && data.key;
  this.componentOptions = componentOptions;
  this.componentInstance = undefined;
  this.parent = undefined;
  this.raw = false;
  this.isStatic = false;
  this.isRootInsert = true;
  this.isComment = false;
  this.isCloned = false;
  this.isOnce = false;
  this.asyncFactory = asyncFactory;
  this.asyncMeta = undefined;
  this.isAsyncPlaceholder = false;
};

var prototypeAccessors = { child: { configurable: true } };

// DEPRECATED: alias for componentInstance for backwards compat.
/* istanbul ignore next */
prototypeAccessors.child.get = function () {
  return this.componentInstance
};

Object.defineProperties( VNode.prototype, prototypeAccessors );

var createEmptyVNode = function (text) {
  if ( text === void 0 ) text = '';

  var node = new VNode();
  node.text = text;
  node.isComment = true;
  return node
};

function createTextVNode (val) {
  return new VNode(undefined, undefined, undefined, String(val))
}

// optimized shallow clone
// used for static nodes and slot nodes because they may be reused across
// multiple renders, cloning them avoids errors when DOM manipulations rely
// on their elm reference.
function cloneVNode (vnode) {
  var cloned = new VNode(
    vnode.tag,
    vnode.data,
    // #7975
    // clone children array to avoid mutating original in case of cloning
    // a child.
    vnode.children && vnode.children.slice(),
    vnode.text,
    vnode.elm,
    vnode.context,
    vnode.componentOptions,
    vnode.asyncFactory
  );
  cloned.ns = vnode.ns;
  cloned.isStatic = vnode.isStatic;
  cloned.key = vnode.key;
  cloned.isComment = vnode.isComment;
  cloned.fnContext = vnode.fnContext;
  cloned.fnOptions = vnode.fnOptions;
  cloned.fnScopeId = vnode.fnScopeId;
  cloned.asyncMeta = vnode.asyncMeta;
  cloned.isCloned = true;
  return cloned
}

/*
 * not type checking this file because flow doesn't play well with
 * dynamically accessing methods on Array prototype
 */

var arrayProto = Array.prototype;
var arrayMethods = Object.create(arrayProto);

var methodsToPatch = [
  'push',
  'pop',
  'shift',
  'unshift',
  'splice',
  'sort',
  'reverse'
];

/**
 * Intercept mutating methods and emit events
 */
methodsToPatch.forEach(function (method) {
  // cache original method
  var original = arrayProto[method];
  def(arrayMethods, method, function mutator () {
    var args = [], len = arguments.length;
    while ( len-- ) args[ len ] = arguments[ len ];

    var result = original.apply(this, args);
    var ob = this.__ob__;
    var inserted;
    switch (method) {
      case 'push':
      case 'unshift':
        inserted = args;
        break
      case 'splice':
        inserted = args.slice(2);
        break
    }
    if (inserted) { ob.observeArray(inserted); }
    // notify change
    ob.dep.notify();
    return result
  });
});

/*  */

var arrayKeys = Object.getOwnPropertyNames(arrayMethods);

/**
 * In some cases we may want to disable observation inside a component's
 * update computation.
 */
var shouldObserve = true;

function toggleObserving (value) {
  shouldObserve = value;
}

/**
 * Observer class that is attached to each observed
 * object. Once attached, the observer converts the target
 * object's property keys into getter/setters that
 * collect dependencies and dispatch updates.
 */
var Observer = function Observer (value) {
  this.value = value;
  this.dep = new Dep();
  this.vmCount = 0;
  def(value, '__ob__', this);
  if (Array.isArray(value)) {
    if (hasProto) {
      {// fixed by xxxxxx 微信小程序使用 plugins 之后，数组方法被直接挂载到了数组对象上，需要执行 copyAugment 逻辑
        if(value.push !== value.__proto__.push){
          copyAugment(value, arrayMethods, arrayKeys);
        } else {
          protoAugment(value, arrayMethods);
        }
      }
    } else {
      copyAugment(value, arrayMethods, arrayKeys);
    }
    this.observeArray(value);
  } else {
    this.walk(value);
  }
};

/**
 * Walk through all properties and convert them into
 * getter/setters. This method should only be called when
 * value type is Object.
 */
Observer.prototype.walk = function walk (obj) {
  var keys = Object.keys(obj);
  for (var i = 0; i < keys.length; i++) {
    defineReactive$$1(obj, keys[i]);
  }
};

/**
 * Observe a list of Array items.
 */
Observer.prototype.observeArray = function observeArray (items) {
  for (var i = 0, l = items.length; i < l; i++) {
    observe(items[i]);
  }
};

// helpers

/**
 * Augment a target Object or Array by intercepting
 * the prototype chain using __proto__
 */
function protoAugment (target, src) {
  /* eslint-disable no-proto */
  target.__proto__ = src;
  /* eslint-enable no-proto */
}

/**
 * Augment a target Object or Array by defining
 * hidden properties.
 */
/* istanbul ignore next */
function copyAugment (target, src, keys) {
  for (var i = 0, l = keys.length; i < l; i++) {
    var key = keys[i];
    def(target, key, src[key]);
  }
}

/**
 * Attempt to create an observer instance for a value,
 * returns the new observer if successfully observed,
 * or the existing observer if the value already has one.
 */
function observe (value, asRootData) {
  if (!isObject(value) || value instanceof VNode) {
    return
  }
  var ob;
  if (hasOwn(value, '__ob__') && value.__ob__ instanceof Observer) {
    ob = value.__ob__;
  } else if (
    shouldObserve &&
    !isServerRendering() &&
    (Array.isArray(value) || isPlainObject(value)) &&
    Object.isExtensible(value) &&
    !value._isVue
  ) {
    ob = new Observer(value);
  }
  if (asRootData && ob) {
    ob.vmCount++;
  }
  return ob
}

/**
 * Define a reactive property on an Object.
 */
function defineReactive$$1 (
  obj,
  key,
  val,
  customSetter,
  shallow
) {
  var dep = new Dep();

  var property = Object.getOwnPropertyDescriptor(obj, key);
  if (property && property.configurable === false) {
    return
  }

  // cater for pre-defined getter/setters
  var getter = property && property.get;
  var setter = property && property.set;
  if ((!getter || setter) && arguments.length === 2) {
    val = obj[key];
  }

  var childOb = !shallow && observe(val);
  Object.defineProperty(obj, key, {
    enumerable: true,
    configurable: true,
    get: function reactiveGetter () {
      var value = getter ? getter.call(obj) : val;
      if (Dep.SharedObject.target) { // fixed by xxxxxx
        dep.depend();
        if (childOb) {
          childOb.dep.depend();
          if (Array.isArray(value)) {
            dependArray(value);
          }
        }
      }
      return value
    },
    set: function reactiveSetter (newVal) {
      var value = getter ? getter.call(obj) : val;
      /* eslint-disable no-self-compare */
      if (newVal === value || (newVal !== newVal && value !== value)) {
        return
      }
      /* eslint-enable no-self-compare */
      if ( true && customSetter) {
        customSetter();
      }
      // #7981: for accessor properties without setter
      if (getter && !setter) { return }
      if (setter) {
        setter.call(obj, newVal);
      } else {
        val = newVal;
      }
      childOb = !shallow && observe(newVal);
      dep.notify();
    }
  });
}

/**
 * Set a property on an object. Adds the new property and
 * triggers change notification if the property doesn't
 * already exist.
 */
function set (target, key, val) {
  if ( true &&
    (isUndef(target) || isPrimitive(target))
  ) {
    warn(("Cannot set reactive property on undefined, null, or primitive value: " + ((target))));
  }
  if (Array.isArray(target) && isValidArrayIndex(key)) {
    target.length = Math.max(target.length, key);
    target.splice(key, 1, val);
    return val
  }
  if (key in target && !(key in Object.prototype)) {
    target[key] = val;
    return val
  }
  var ob = (target).__ob__;
  if (target._isVue || (ob && ob.vmCount)) {
     true && warn(
      'Avoid adding reactive properties to a Vue instance or its root $data ' +
      'at runtime - declare it upfront in the data option.'
    );
    return val
  }
  if (!ob) {
    target[key] = val;
    return val
  }
  defineReactive$$1(ob.value, key, val);
  ob.dep.notify();
  return val
}

/**
 * Delete a property and trigger change if necessary.
 */
function del (target, key) {
  if ( true &&
    (isUndef(target) || isPrimitive(target))
  ) {
    warn(("Cannot delete reactive property on undefined, null, or primitive value: " + ((target))));
  }
  if (Array.isArray(target) && isValidArrayIndex(key)) {
    target.splice(key, 1);
    return
  }
  var ob = (target).__ob__;
  if (target._isVue || (ob && ob.vmCount)) {
     true && warn(
      'Avoid deleting properties on a Vue instance or its root $data ' +
      '- just set it to null.'
    );
    return
  }
  if (!hasOwn(target, key)) {
    return
  }
  delete target[key];
  if (!ob) {
    return
  }
  ob.dep.notify();
}

/**
 * Collect dependencies on array elements when the array is touched, since
 * we cannot intercept array element access like property getters.
 */
function dependArray (value) {
  for (var e = (void 0), i = 0, l = value.length; i < l; i++) {
    e = value[i];
    e && e.__ob__ && e.__ob__.dep.depend();
    if (Array.isArray(e)) {
      dependArray(e);
    }
  }
}

/*  */

/**
 * Option overwriting strategies are functions that handle
 * how to merge a parent option value and a child option
 * value into the final value.
 */
var strats = config.optionMergeStrategies;

/**
 * Options with restrictions
 */
if (true) {
  strats.el = strats.propsData = function (parent, child, vm, key) {
    if (!vm) {
      warn(
        "option \"" + key + "\" can only be used during instance " +
        'creation with the `new` keyword.'
      );
    }
    return defaultStrat(parent, child)
  };
}

/**
 * Helper that recursively merges two data objects together.
 */
function mergeData (to, from) {
  if (!from) { return to }
  var key, toVal, fromVal;

  var keys = hasSymbol
    ? Reflect.ownKeys(from)
    : Object.keys(from);

  for (var i = 0; i < keys.length; i++) {
    key = keys[i];
    // in case the object is already observed...
    if (key === '__ob__') { continue }
    toVal = to[key];
    fromVal = from[key];
    if (!hasOwn(to, key)) {
      set(to, key, fromVal);
    } else if (
      toVal !== fromVal &&
      isPlainObject(toVal) &&
      isPlainObject(fromVal)
    ) {
      mergeData(toVal, fromVal);
    }
  }
  return to
}

/**
 * Data
 */
function mergeDataOrFn (
  parentVal,
  childVal,
  vm
) {
  if (!vm) {
    // in a Vue.extend merge, both should be functions
    if (!childVal) {
      return parentVal
    }
    if (!parentVal) {
      return childVal
    }
    // when parentVal & childVal are both present,
    // we need to return a function that returns the
    // merged result of both functions... no need to
    // check if parentVal is a function here because
    // it has to be a function to pass previous merges.
    return function mergedDataFn () {
      return mergeData(
        typeof childVal === 'function' ? childVal.call(this, this) : childVal,
        typeof parentVal === 'function' ? parentVal.call(this, this) : parentVal
      )
    }
  } else {
    return function mergedInstanceDataFn () {
      // instance merge
      var instanceData = typeof childVal === 'function'
        ? childVal.call(vm, vm)
        : childVal;
      var defaultData = typeof parentVal === 'function'
        ? parentVal.call(vm, vm)
        : parentVal;
      if (instanceData) {
        return mergeData(instanceData, defaultData)
      } else {
        return defaultData
      }
    }
  }
}

strats.data = function (
  parentVal,
  childVal,
  vm
) {
  if (!vm) {
    if (childVal && typeof childVal !== 'function') {
       true && warn(
        'The "data" option should be a function ' +
        'that returns a per-instance value in component ' +
        'definitions.',
        vm
      );

      return parentVal
    }
    return mergeDataOrFn(parentVal, childVal)
  }

  return mergeDataOrFn(parentVal, childVal, vm)
};

/**
 * Hooks and props are merged as arrays.
 */
function mergeHook (
  parentVal,
  childVal
) {
  var res = childVal
    ? parentVal
      ? parentVal.concat(childVal)
      : Array.isArray(childVal)
        ? childVal
        : [childVal]
    : parentVal;
  return res
    ? dedupeHooks(res)
    : res
}

function dedupeHooks (hooks) {
  var res = [];
  for (var i = 0; i < hooks.length; i++) {
    if (res.indexOf(hooks[i]) === -1) {
      res.push(hooks[i]);
    }
  }
  return res
}

LIFECYCLE_HOOKS.forEach(function (hook) {
  strats[hook] = mergeHook;
});

/**
 * Assets
 *
 * When a vm is present (instance creation), we need to do
 * a three-way merge between constructor options, instance
 * options and parent options.
 */
function mergeAssets (
  parentVal,
  childVal,
  vm,
  key
) {
  var res = Object.create(parentVal || null);
  if (childVal) {
     true && assertObjectType(key, childVal, vm);
    return extend(res, childVal)
  } else {
    return res
  }
}

ASSET_TYPES.forEach(function (type) {
  strats[type + 's'] = mergeAssets;
});

/**
 * Watchers.
 *
 * Watchers hashes should not overwrite one
 * another, so we merge them as arrays.
 */
strats.watch = function (
  parentVal,
  childVal,
  vm,
  key
) {
  // work around Firefox's Object.prototype.watch...
  if (parentVal === nativeWatch) { parentVal = undefined; }
  if (childVal === nativeWatch) { childVal = undefined; }
  /* istanbul ignore if */
  if (!childVal) { return Object.create(parentVal || null) }
  if (true) {
    assertObjectType(key, childVal, vm);
  }
  if (!parentVal) { return childVal }
  var ret = {};
  extend(ret, parentVal);
  for (var key$1 in childVal) {
    var parent = ret[key$1];
    var child = childVal[key$1];
    if (parent && !Array.isArray(parent)) {
      parent = [parent];
    }
    ret[key$1] = parent
      ? parent.concat(child)
      : Array.isArray(child) ? child : [child];
  }
  return ret
};

/**
 * Other object hashes.
 */
strats.props =
strats.methods =
strats.inject =
strats.computed = function (
  parentVal,
  childVal,
  vm,
  key
) {
  if (childVal && "development" !== 'production') {
    assertObjectType(key, childVal, vm);
  }
  if (!parentVal) { return childVal }
  var ret = Object.create(null);
  extend(ret, parentVal);
  if (childVal) { extend(ret, childVal); }
  return ret
};
strats.provide = mergeDataOrFn;

/**
 * Default strategy.
 */
var defaultStrat = function (parentVal, childVal) {
  return childVal === undefined
    ? parentVal
    : childVal
};

/**
 * Validate component names
 */
function checkComponents (options) {
  for (var key in options.components) {
    validateComponentName(key);
  }
}

function validateComponentName (name) {
  if (!new RegExp(("^[a-zA-Z][\\-\\.0-9_" + (unicodeRegExp.source) + "]*$")).test(name)) {
    warn(
      'Invalid component name: "' + name + '". Component names ' +
      'should conform to valid custom element name in html5 specification.'
    );
  }
  if (isBuiltInTag(name) || config.isReservedTag(name)) {
    warn(
      'Do not use built-in or reserved HTML elements as component ' +
      'id: ' + name
    );
  }
}

/**
 * Ensure all props option syntax are normalized into the
 * Object-based format.
 */
function normalizeProps (options, vm) {
  var props = options.props;
  if (!props) { return }
  var res = {};
  var i, val, name;
  if (Array.isArray(props)) {
    i = props.length;
    while (i--) {
      val = props[i];
      if (typeof val === 'string') {
        name = camelize(val);
        res[name] = { type: null };
      } else if (true) {
        warn('props must be strings when using array syntax.');
      }
    }
  } else if (isPlainObject(props)) {
    for (var key in props) {
      val = props[key];
      name = camelize(key);
      res[name] = isPlainObject(val)
        ? val
        : { type: val };
    }
  } else if (true) {
    warn(
      "Invalid value for option \"props\": expected an Array or an Object, " +
      "but got " + (toRawType(props)) + ".",
      vm
    );
  }
  options.props = res;
}

/**
 * Normalize all injections into Object-based format
 */
function normalizeInject (options, vm) {
  var inject = options.inject;
  if (!inject) { return }
  var normalized = options.inject = {};
  if (Array.isArray(inject)) {
    for (var i = 0; i < inject.length; i++) {
      normalized[inject[i]] = { from: inject[i] };
    }
  } else if (isPlainObject(inject)) {
    for (var key in inject) {
      var val = inject[key];
      normalized[key] = isPlainObject(val)
        ? extend({ from: key }, val)
        : { from: val };
    }
  } else if (true) {
    warn(
      "Invalid value for option \"inject\": expected an Array or an Object, " +
      "but got " + (toRawType(inject)) + ".",
      vm
    );
  }
}

/**
 * Normalize raw function directives into object format.
 */
function normalizeDirectives (options) {
  var dirs = options.directives;
  if (dirs) {
    for (var key in dirs) {
      var def$$1 = dirs[key];
      if (typeof def$$1 === 'function') {
        dirs[key] = { bind: def$$1, update: def$$1 };
      }
    }
  }
}

function assertObjectType (name, value, vm) {
  if (!isPlainObject(value)) {
    warn(
      "Invalid value for option \"" + name + "\": expected an Object, " +
      "but got " + (toRawType(value)) + ".",
      vm
    );
  }
}

/**
 * Merge two option objects into a new one.
 * Core utility used in both instantiation and inheritance.
 */
function mergeOptions (
  parent,
  child,
  vm
) {
  if (true) {
    checkComponents(child);
  }

  if (typeof child === 'function') {
    child = child.options;
  }

  normalizeProps(child, vm);
  normalizeInject(child, vm);
  normalizeDirectives(child);

  // Apply extends and mixins on the child options,
  // but only if it is a raw options object that isn't
  // the result of another mergeOptions call.
  // Only merged options has the _base property.
  if (!child._base) {
    if (child.extends) {
      parent = mergeOptions(parent, child.extends, vm);
    }
    if (child.mixins) {
      for (var i = 0, l = child.mixins.length; i < l; i++) {
        parent = mergeOptions(parent, child.mixins[i], vm);
      }
    }
  }

  var options = {};
  var key;
  for (key in parent) {
    mergeField(key);
  }
  for (key in child) {
    if (!hasOwn(parent, key)) {
      mergeField(key);
    }
  }
  function mergeField (key) {
    var strat = strats[key] || defaultStrat;
    options[key] = strat(parent[key], child[key], vm, key);
  }
  return options
}

/**
 * Resolve an asset.
 * This function is used because child instances need access
 * to assets defined in its ancestor chain.
 */
function resolveAsset (
  options,
  type,
  id,
  warnMissing
) {
  /* istanbul ignore if */
  if (typeof id !== 'string') {
    return
  }
  var assets = options[type];
  // check local registration variations first
  if (hasOwn(assets, id)) { return assets[id] }
  var camelizedId = camelize(id);
  if (hasOwn(assets, camelizedId)) { return assets[camelizedId] }
  var PascalCaseId = capitalize(camelizedId);
  if (hasOwn(assets, PascalCaseId)) { return assets[PascalCaseId] }
  // fallback to prototype chain
  var res = assets[id] || assets[camelizedId] || assets[PascalCaseId];
  if ( true && warnMissing && !res) {
    warn(
      'Failed to resolve ' + type.slice(0, -1) + ': ' + id,
      options
    );
  }
  return res
}

/*  */



function validateProp (
  key,
  propOptions,
  propsData,
  vm
) {
  var prop = propOptions[key];
  var absent = !hasOwn(propsData, key);
  var value = propsData[key];
  // boolean casting
  var booleanIndex = getTypeIndex(Boolean, prop.type);
  if (booleanIndex > -1) {
    if (absent && !hasOwn(prop, 'default')) {
      value = false;
    } else if (value === '' || value === hyphenate(key)) {
      // only cast empty string / same name to boolean if
      // boolean has higher priority
      var stringIndex = getTypeIndex(String, prop.type);
      if (stringIndex < 0 || booleanIndex < stringIndex) {
        value = true;
      }
    }
  }
  // check default value
  if (value === undefined) {
    value = getPropDefaultValue(vm, prop, key);
    // since the default value is a fresh copy,
    // make sure to observe it.
    var prevShouldObserve = shouldObserve;
    toggleObserving(true);
    observe(value);
    toggleObserving(prevShouldObserve);
  }
  if (
    true
  ) {
    assertProp(prop, key, value, vm, absent);
  }
  return value
}

/**
 * Get the default value of a prop.
 */
function getPropDefaultValue (vm, prop, key) {
  // no default, return undefined
  if (!hasOwn(prop, 'default')) {
    return undefined
  }
  var def = prop.default;
  // warn against non-factory defaults for Object & Array
  if ( true && isObject(def)) {
    warn(
      'Invalid default value for prop "' + key + '": ' +
      'Props with type Object/Array must use a factory function ' +
      'to return the default value.',
      vm
    );
  }
  // the raw prop value was also undefined from previous render,
  // return previous default value to avoid unnecessary watcher trigger
  if (vm && vm.$options.propsData &&
    vm.$options.propsData[key] === undefined &&
    vm._props[key] !== undefined
  ) {
    return vm._props[key]
  }
  // call factory function for non-Function types
  // a value is Function if its prototype is function even across different execution context
  return typeof def === 'function' && getType(prop.type) !== 'Function'
    ? def.call(vm)
    : def
}

/**
 * Assert whether a prop is valid.
 */
function assertProp (
  prop,
  name,
  value,
  vm,
  absent
) {
  if (prop.required && absent) {
    warn(
      'Missing required prop: "' + name + '"',
      vm
    );
    return
  }
  if (value == null && !prop.required) {
    return
  }
  var type = prop.type;
  var valid = !type || type === true;
  var expectedTypes = [];
  if (type) {
    if (!Array.isArray(type)) {
      type = [type];
    }
    for (var i = 0; i < type.length && !valid; i++) {
      var assertedType = assertType(value, type[i]);
      expectedTypes.push(assertedType.expectedType || '');
      valid = assertedType.valid;
    }
  }

  if (!valid) {
    warn(
      getInvalidTypeMessage(name, value, expectedTypes),
      vm
    );
    return
  }
  var validator = prop.validator;
  if (validator) {
    if (!validator(value)) {
      warn(
        'Invalid prop: custom validator check failed for prop "' + name + '".',
        vm
      );
    }
  }
}

var simpleCheckRE = /^(String|Number|Boolean|Function|Symbol)$/;

function assertType (value, type) {
  var valid;
  var expectedType = getType(type);
  if (simpleCheckRE.test(expectedType)) {
    var t = typeof value;
    valid = t === expectedType.toLowerCase();
    // for primitive wrapper objects
    if (!valid && t === 'object') {
      valid = value instanceof type;
    }
  } else if (expectedType === 'Object') {
    valid = isPlainObject(value);
  } else if (expectedType === 'Array') {
    valid = Array.isArray(value);
  } else {
    valid = value instanceof type;
  }
  return {
    valid: valid,
    expectedType: expectedType
  }
}

/**
 * Use function string name to check built-in types,
 * because a simple equality check will fail when running
 * across different vms / iframes.
 */
function getType (fn) {
  var match = fn && fn.toString().match(/^\s*function (\w+)/);
  return match ? match[1] : ''
}

function isSameType (a, b) {
  return getType(a) === getType(b)
}

function getTypeIndex (type, expectedTypes) {
  if (!Array.isArray(expectedTypes)) {
    return isSameType(expectedTypes, type) ? 0 : -1
  }
  for (var i = 0, len = expectedTypes.length; i < len; i++) {
    if (isSameType(expectedTypes[i], type)) {
      return i
    }
  }
  return -1
}

function getInvalidTypeMessage (name, value, expectedTypes) {
  var message = "Invalid prop: type check failed for prop \"" + name + "\"." +
    " Expected " + (expectedTypes.map(capitalize).join(', '));
  var expectedType = expectedTypes[0];
  var receivedType = toRawType(value);
  var expectedValue = styleValue(value, expectedType);
  var receivedValue = styleValue(value, receivedType);
  // check if we need to specify expected value
  if (expectedTypes.length === 1 &&
      isExplicable(expectedType) &&
      !isBoolean(expectedType, receivedType)) {
    message += " with value " + expectedValue;
  }
  message += ", got " + receivedType + " ";
  // check if we need to specify received value
  if (isExplicable(receivedType)) {
    message += "with value " + receivedValue + ".";
  }
  return message
}

function styleValue (value, type) {
  if (type === 'String') {
    return ("\"" + value + "\"")
  } else if (type === 'Number') {
    return ("" + (Number(value)))
  } else {
    return ("" + value)
  }
}

function isExplicable (value) {
  var explicitTypes = ['string', 'number', 'boolean'];
  return explicitTypes.some(function (elem) { return value.toLowerCase() === elem; })
}

function isBoolean () {
  var args = [], len = arguments.length;
  while ( len-- ) args[ len ] = arguments[ len ];

  return args.some(function (elem) { return elem.toLowerCase() === 'boolean'; })
}

/*  */

function handleError (err, vm, info) {
  // Deactivate deps tracking while processing error handler to avoid possible infinite rendering.
  // See: https://github.com/vuejs/vuex/issues/1505
  pushTarget();
  try {
    if (vm) {
      var cur = vm;
      while ((cur = cur.$parent)) {
        var hooks = cur.$options.errorCaptured;
        if (hooks) {
          for (var i = 0; i < hooks.length; i++) {
            try {
              var capture = hooks[i].call(cur, err, vm, info) === false;
              if (capture) { return }
            } catch (e) {
              globalHandleError(e, cur, 'errorCaptured hook');
            }
          }
        }
      }
    }
    globalHandleError(err, vm, info);
  } finally {
    popTarget();
  }
}

function invokeWithErrorHandling (
  handler,
  context,
  args,
  vm,
  info
) {
  var res;
  try {
    res = args ? handler.apply(context, args) : handler.call(context);
    if (res && !res._isVue && isPromise(res) && !res._handled) {
      res.catch(function (e) { return handleError(e, vm, info + " (Promise/async)"); });
      // issue #9511
      // avoid catch triggering multiple times when nested calls
      res._handled = true;
    }
  } catch (e) {
    handleError(e, vm, info);
  }
  return res
}

function globalHandleError (err, vm, info) {
  if (config.errorHandler) {
    try {
      return config.errorHandler.call(null, err, vm, info)
    } catch (e) {
      // if the user intentionally throws the original error in the handler,
      // do not log it twice
      if (e !== err) {
        logError(e, null, 'config.errorHandler');
      }
    }
  }
  logError(err, vm, info);
}

function logError (err, vm, info) {
  if (true) {
    warn(("Error in " + info + ": \"" + (err.toString()) + "\""), vm);
  }
  /* istanbul ignore else */
  if ((inBrowser || inWeex) && typeof console !== 'undefined') {
    console.error(err);
  } else {
    throw err
  }
}

/*  */

var callbacks = [];
var pending = false;

function flushCallbacks () {
  pending = false;
  var copies = callbacks.slice(0);
  callbacks.length = 0;
  for (var i = 0; i < copies.length; i++) {
    copies[i]();
  }
}

// Here we have async deferring wrappers using microtasks.
// In 2.5 we used (macro) tasks (in combination with microtasks).
// However, it has subtle problems when state is changed right before repaint
// (e.g. #6813, out-in transitions).
// Also, using (macro) tasks in event handler would cause some weird behaviors
// that cannot be circumvented (e.g. #7109, #7153, #7546, #7834, #8109).
// So we now use microtasks everywhere, again.
// A major drawback of this tradeoff is that there are some scenarios
// where microtasks have too high a priority and fire in between supposedly
// sequential events (e.g. #4521, #6690, which have workarounds)
// or even between bubbling of the same event (#6566).
var timerFunc;

// The nextTick behavior leverages the microtask queue, which can be accessed
// via either native Promise.then or MutationObserver.
// MutationObserver has wider support, however it is seriously bugged in
// UIWebView in iOS >= 9.3.3 when triggered in touch event handlers. It
// completely stops working after triggering a few times... so, if native
// Promise is available, we will use it:
/* istanbul ignore next, $flow-disable-line */
if (typeof Promise !== 'undefined' && isNative(Promise)) {
  var p = Promise.resolve();
  timerFunc = function () {
    p.then(flushCallbacks);
    // In problematic UIWebViews, Promise.then doesn't completely break, but
    // it can get stuck in a weird state where callbacks are pushed into the
    // microtask queue but the queue isn't being flushed, until the browser
    // needs to do some other work, e.g. handle a timer. Therefore we can
    // "force" the microtask queue to be flushed by adding an empty timer.
    if (isIOS) { setTimeout(noop); }
  };
} else if (!isIE && typeof MutationObserver !== 'undefined' && (
  isNative(MutationObserver) ||
  // PhantomJS and iOS 7.x
  MutationObserver.toString() === '[object MutationObserverConstructor]'
)) {
  // Use MutationObserver where native Promise is not available,
  // e.g. PhantomJS, iOS7, Android 4.4
  // (#6466 MutationObserver is unreliable in IE11)
  var counter = 1;
  var observer = new MutationObserver(flushCallbacks);
  var textNode = document.createTextNode(String(counter));
  observer.observe(textNode, {
    characterData: true
  });
  timerFunc = function () {
    counter = (counter + 1) % 2;
    textNode.data = String(counter);
  };
} else if (typeof setImmediate !== 'undefined' && isNative(setImmediate)) {
  // Fallback to setImmediate.
  // Technically it leverages the (macro) task queue,
  // but it is still a better choice than setTimeout.
  timerFunc = function () {
    setImmediate(flushCallbacks);
  };
} else {
  // Fallback to setTimeout.
  timerFunc = function () {
    setTimeout(flushCallbacks, 0);
  };
}

function nextTick (cb, ctx) {
  var _resolve;
  callbacks.push(function () {
    if (cb) {
      try {
        cb.call(ctx);
      } catch (e) {
        handleError(e, ctx, 'nextTick');
      }
    } else if (_resolve) {
      _resolve(ctx);
    }
  });
  if (!pending) {
    pending = true;
    timerFunc();
  }
  // $flow-disable-line
  if (!cb && typeof Promise !== 'undefined') {
    return new Promise(function (resolve) {
      _resolve = resolve;
    })
  }
}

/*  */

/* not type checking this file because flow doesn't play well with Proxy */

var initProxy;

if (true) {
  var allowedGlobals = makeMap(
    'Infinity,undefined,NaN,isFinite,isNaN,' +
    'parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,' +
    'Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,' +
    'require' // for Webpack/Browserify
  );

  var warnNonPresent = function (target, key) {
    warn(
      "Property or method \"" + key + "\" is not defined on the instance but " +
      'referenced during render. Make sure that this property is reactive, ' +
      'either in the data option, or for class-based components, by ' +
      'initializing the property. ' +
      'See: https://vuejs.org/v2/guide/reactivity.html#Declaring-Reactive-Properties.',
      target
    );
  };

  var warnReservedPrefix = function (target, key) {
    warn(
      "Property \"" + key + "\" must be accessed with \"$data." + key + "\" because " +
      'properties starting with "$" or "_" are not proxied in the Vue instance to ' +
      'prevent conflicts with Vue internals. ' +
      'See: https://vuejs.org/v2/api/#data',
      target
    );
  };

  var hasProxy =
    typeof Proxy !== 'undefined' && isNative(Proxy);

  if (hasProxy) {
    var isBuiltInModifier = makeMap('stop,prevent,self,ctrl,shift,alt,meta,exact');
    config.keyCodes = new Proxy(config.keyCodes, {
      set: function set (target, key, value) {
        if (isBuiltInModifier(key)) {
          warn(("Avoid overwriting built-in modifier in config.keyCodes: ." + key));
          return false
        } else {
          target[key] = value;
          return true
        }
      }
    });
  }

  var hasHandler = {
    has: function has (target, key) {
      var has = key in target;
      var isAllowed = allowedGlobals(key) ||
        (typeof key === 'string' && key.charAt(0) === '_' && !(key in target.$data));
      if (!has && !isAllowed) {
        if (key in target.$data) { warnReservedPrefix(target, key); }
        else { warnNonPresent(target, key); }
      }
      return has || !isAllowed
    }
  };

  var getHandler = {
    get: function get (target, key) {
      if (typeof key === 'string' && !(key in target)) {
        if (key in target.$data) { warnReservedPrefix(target, key); }
        else { warnNonPresent(target, key); }
      }
      return target[key]
    }
  };

  initProxy = function initProxy (vm) {
    if (hasProxy) {
      // determine which proxy handler to use
      var options = vm.$options;
      var handlers = options.render && options.render._withStripped
        ? getHandler
        : hasHandler;
      vm._renderProxy = new Proxy(vm, handlers);
    } else {
      vm._renderProxy = vm;
    }
  };
}

/*  */

var seenObjects = new _Set();

/**
 * Recursively traverse an object to evoke all converted
 * getters, so that every nested property inside the object
 * is collected as a "deep" dependency.
 */
function traverse (val) {
  _traverse(val, seenObjects);
  seenObjects.clear();
}

function _traverse (val, seen) {
  var i, keys;
  var isA = Array.isArray(val);
  if ((!isA && !isObject(val)) || Object.isFrozen(val) || val instanceof VNode) {
    return
  }
  if (val.__ob__) {
    var depId = val.__ob__.dep.id;
    if (seen.has(depId)) {
      return
    }
    seen.add(depId);
  }
  if (isA) {
    i = val.length;
    while (i--) { _traverse(val[i], seen); }
  } else {
    keys = Object.keys(val);
    i = keys.length;
    while (i--) { _traverse(val[keys[i]], seen); }
  }
}

var mark;
var measure;

if (true) {
  var perf = inBrowser && window.performance;
  /* istanbul ignore if */
  if (
    perf &&
    perf.mark &&
    perf.measure &&
    perf.clearMarks &&
    perf.clearMeasures
  ) {
    mark = function (tag) { return perf.mark(tag); };
    measure = function (name, startTag, endTag) {
      perf.measure(name, startTag, endTag);
      perf.clearMarks(startTag);
      perf.clearMarks(endTag);
      // perf.clearMeasures(name)
    };
  }
}

/*  */

var normalizeEvent = cached(function (name) {
  var passive = name.charAt(0) === '&';
  name = passive ? name.slice(1) : name;
  var once$$1 = name.charAt(0) === '~'; // Prefixed last, checked first
  name = once$$1 ? name.slice(1) : name;
  var capture = name.charAt(0) === '!';
  name = capture ? name.slice(1) : name;
  return {
    name: name,
    once: once$$1,
    capture: capture,
    passive: passive
  }
});

function createFnInvoker (fns, vm) {
  function invoker () {
    var arguments$1 = arguments;

    var fns = invoker.fns;
    if (Array.isArray(fns)) {
      var cloned = fns.slice();
      for (var i = 0; i < cloned.length; i++) {
        invokeWithErrorHandling(cloned[i], null, arguments$1, vm, "v-on handler");
      }
    } else {
      // return handler return value for single handlers
      return invokeWithErrorHandling(fns, null, arguments, vm, "v-on handler")
    }
  }
  invoker.fns = fns;
  return invoker
}

function updateListeners (
  on,
  oldOn,
  add,
  remove$$1,
  createOnceHandler,
  vm
) {
  var name, def$$1, cur, old, event;
  for (name in on) {
    def$$1 = cur = on[name];
    old = oldOn[name];
    event = normalizeEvent(name);
    if (isUndef(cur)) {
       true && warn(
        "Invalid handler for event \"" + (event.name) + "\": got " + String(cur),
        vm
      );
    } else if (isUndef(old)) {
      if (isUndef(cur.fns)) {
        cur = on[name] = createFnInvoker(cur, vm);
      }
      if (isTrue(event.once)) {
        cur = on[name] = createOnceHandler(event.name, cur, event.capture);
      }
      add(event.name, cur, event.capture, event.passive, event.params);
    } else if (cur !== old) {
      old.fns = cur;
      on[name] = old;
    }
  }
  for (name in oldOn) {
    if (isUndef(on[name])) {
      event = normalizeEvent(name);
      remove$$1(event.name, oldOn[name], event.capture);
    }
  }
}

/*  */

/*  */

// fixed by xxxxxx (mp properties)
function extractPropertiesFromVNodeData(data, Ctor, res, context) {
  var propOptions = Ctor.options.mpOptions && Ctor.options.mpOptions.properties;
  if (isUndef(propOptions)) {
    return res
  }
  var externalClasses = Ctor.options.mpOptions.externalClasses || [];
  var attrs = data.attrs;
  var props = data.props;
  if (isDef(attrs) || isDef(props)) {
    for (var key in propOptions) {
      var altKey = hyphenate(key);
      var result = checkProp(res, props, key, altKey, true) ||
          checkProp(res, attrs, key, altKey, false);
      // externalClass
      if (
        result &&
        res[key] &&
        externalClasses.indexOf(altKey) !== -1 &&
        context[camelize(res[key])]
      ) {
        // 赋值 externalClass 真正的值(模板里 externalClass 的值可能是字符串)
        res[key] = context[camelize(res[key])];
      }
    }
  }
  return res
}

function extractPropsFromVNodeData (
  data,
  Ctor,
  tag,
  context// fixed by xxxxxx
) {
  // we are only extracting raw values here.
  // validation and default values are handled in the child
  // component itself.
  var propOptions = Ctor.options.props;
  if (isUndef(propOptions)) {
    // fixed by xxxxxx
    return extractPropertiesFromVNodeData(data, Ctor, {}, context)
  }
  var res = {};
  var attrs = data.attrs;
  var props = data.props;
  if (isDef(attrs) || isDef(props)) {
    for (var key in propOptions) {
      var altKey = hyphenate(key);
      if (true) {
        var keyInLowerCase = key.toLowerCase();
        if (
          key !== keyInLowerCase &&
          attrs && hasOwn(attrs, keyInLowerCase)
        ) {
          tip(
            "Prop \"" + keyInLowerCase + "\" is passed to component " +
            (formatComponentName(tag || Ctor)) + ", but the declared prop name is" +
            " \"" + key + "\". " +
            "Note that HTML attributes are case-insensitive and camelCased " +
            "props need to use their kebab-case equivalents when using in-DOM " +
            "templates. You should probably use \"" + altKey + "\" instead of \"" + key + "\"."
          );
        }
      }
      checkProp(res, props, key, altKey, true) ||
      checkProp(res, attrs, key, altKey, false);
    }
  }
  // fixed by xxxxxx
  return extractPropertiesFromVNodeData(data, Ctor, res, context)
}

function checkProp (
  res,
  hash,
  key,
  altKey,
  preserve
) {
  if (isDef(hash)) {
    if (hasOwn(hash, key)) {
      res[key] = hash[key];
      if (!preserve) {
        delete hash[key];
      }
      return true
    } else if (hasOwn(hash, altKey)) {
      res[key] = hash[altKey];
      if (!preserve) {
        delete hash[altKey];
      }
      return true
    }
  }
  return false
}

/*  */

// The template compiler attempts to minimize the need for normalization by
// statically analyzing the template at compile time.
//
// For plain HTML markup, normalization can be completely skipped because the
// generated render function is guaranteed to return Array<VNode>. There are
// two cases where extra normalization is needed:

// 1. When the children contains components - because a functional component
// may return an Array instead of a single root. In this case, just a simple
// normalization is needed - if any child is an Array, we flatten the whole
// thing with Array.prototype.concat. It is guaranteed to be only 1-level deep
// because functional components already normalize their own children.
function simpleNormalizeChildren (children) {
  for (var i = 0; i < children.length; i++) {
    if (Array.isArray(children[i])) {
      return Array.prototype.concat.apply([], children)
    }
  }
  return children
}

// 2. When the children contains constructs that always generated nested Arrays,
// e.g. <template>, <slot>, v-for, or when the children is provided by user
// with hand-written render functions / JSX. In such cases a full normalization
// is needed to cater to all possible types of children values.
function normalizeChildren (children) {
  return isPrimitive(children)
    ? [createTextVNode(children)]
    : Array.isArray(children)
      ? normalizeArrayChildren(children)
      : undefined
}

function isTextNode (node) {
  return isDef(node) && isDef(node.text) && isFalse(node.isComment)
}

function normalizeArrayChildren (children, nestedIndex) {
  var res = [];
  var i, c, lastIndex, last;
  for (i = 0; i < children.length; i++) {
    c = children[i];
    if (isUndef(c) || typeof c === 'boolean') { continue }
    lastIndex = res.length - 1;
    last = res[lastIndex];
    //  nested
    if (Array.isArray(c)) {
      if (c.length > 0) {
        c = normalizeArrayChildren(c, ((nestedIndex || '') + "_" + i));
        // merge adjacent text nodes
        if (isTextNode(c[0]) && isTextNode(last)) {
          res[lastIndex] = createTextVNode(last.text + (c[0]).text);
          c.shift();
        }
        res.push.apply(res, c);
      }
    } else if (isPrimitive(c)) {
      if (isTextNode(last)) {
        // merge adjacent text nodes
        // this is necessary for SSR hydration because text nodes are
        // essentially merged when rendered to HTML strings
        res[lastIndex] = createTextVNode(last.text + c);
      } else if (c !== '') {
        // convert primitive to vnode
        res.push(createTextVNode(c));
      }
    } else {
      if (isTextNode(c) && isTextNode(last)) {
        // merge adjacent text nodes
        res[lastIndex] = createTextVNode(last.text + c.text);
      } else {
        // default key for nested array children (likely generated by v-for)
        if (isTrue(children._isVList) &&
          isDef(c.tag) &&
          isUndef(c.key) &&
          isDef(nestedIndex)) {
          c.key = "__vlist" + nestedIndex + "_" + i + "__";
        }
        res.push(c);
      }
    }
  }
  return res
}

/*  */

function initProvide (vm) {
  var provide = vm.$options.provide;
  if (provide) {
    vm._provided = typeof provide === 'function'
      ? provide.call(vm)
      : provide;
  }
}

function initInjections (vm) {
  var result = resolveInject(vm.$options.inject, vm);
  if (result) {
    toggleObserving(false);
    Object.keys(result).forEach(function (key) {
      /* istanbul ignore else */
      if (true) {
        defineReactive$$1(vm, key, result[key], function () {
          warn(
            "Avoid mutating an injected value directly since the changes will be " +
            "overwritten whenever the provided component re-renders. " +
            "injection being mutated: \"" + key + "\"",
            vm
          );
        });
      } else {}
    });
    toggleObserving(true);
  }
}

function resolveInject (inject, vm) {
  if (inject) {
    // inject is :any because flow is not smart enough to figure out cached
    var result = Object.create(null);
    var keys = hasSymbol
      ? Reflect.ownKeys(inject)
      : Object.keys(inject);

    for (var i = 0; i < keys.length; i++) {
      var key = keys[i];
      // #6574 in case the inject object is observed...
      if (key === '__ob__') { continue }
      var provideKey = inject[key].from;
      var source = vm;
      while (source) {
        if (source._provided && hasOwn(source._provided, provideKey)) {
          result[key] = source._provided[provideKey];
          break
        }
        source = source.$parent;
      }
      if (!source) {
        if ('default' in inject[key]) {
          var provideDefault = inject[key].default;
          result[key] = typeof provideDefault === 'function'
            ? provideDefault.call(vm)
            : provideDefault;
        } else if (true) {
          warn(("Injection \"" + key + "\" not found"), vm);
        }
      }
    }
    return result
  }
}

/*  */



/**
 * Runtime helper for resolving raw children VNodes into a slot object.
 */
function resolveSlots (
  children,
  context
) {
  if (!children || !children.length) {
    return {}
  }
  var slots = {};
  for (var i = 0, l = children.length; i < l; i++) {
    var child = children[i];
    var data = child.data;
    // remove slot attribute if the node is resolved as a Vue slot node
    if (data && data.attrs && data.attrs.slot) {
      delete data.attrs.slot;
    }
    // named slots should only be respected if the vnode was rendered in the
    // same context.
    if ((child.context === context || child.fnContext === context) &&
      data && data.slot != null
    ) {
      var name = data.slot;
      var slot = (slots[name] || (slots[name] = []));
      if (child.tag === 'template') {
        slot.push.apply(slot, child.children || []);
      } else {
        slot.push(child);
      }
    } else {
      // fixed by xxxxxx 临时 hack 掉 uni-app 中的异步 name slot page
      if(child.asyncMeta && child.asyncMeta.data && child.asyncMeta.data.slot === 'page'){
        (slots['page'] || (slots['page'] = [])).push(child);
      }else{
        (slots.default || (slots.default = [])).push(child);
      }
    }
  }
  // ignore slots that contains only whitespace
  for (var name$1 in slots) {
    if (slots[name$1].every(isWhitespace)) {
      delete slots[name$1];
    }
  }
  return slots
}

function isWhitespace (node) {
  return (node.isComment && !node.asyncFactory) || node.text === ' '
}

/*  */

function normalizeScopedSlots (
  slots,
  normalSlots,
  prevSlots
) {
  var res;
  var hasNormalSlots = Object.keys(normalSlots).length > 0;
  var isStable = slots ? !!slots.$stable : !hasNormalSlots;
  var key = slots && slots.$key;
  if (!slots) {
    res = {};
  } else if (slots._normalized) {
    // fast path 1: child component re-render only, parent did not change
    return slots._normalized
  } else if (
    isStable &&
    prevSlots &&
    prevSlots !== emptyObject &&
    key === prevSlots.$key &&
    !hasNormalSlots &&
    !prevSlots.$hasNormal
  ) {
    // fast path 2: stable scoped slots w/ no normal slots to proxy,
    // only need to normalize once
    return prevSlots
  } else {
    res = {};
    for (var key$1 in slots) {
      if (slots[key$1] && key$1[0] !== '$') {
        res[key$1] = normalizeScopedSlot(normalSlots, key$1, slots[key$1]);
      }
    }
  }
  // expose normal slots on scopedSlots
  for (var key$2 in normalSlots) {
    if (!(key$2 in res)) {
      res[key$2] = proxyNormalSlot(normalSlots, key$2);
    }
  }
  // avoriaz seems to mock a non-extensible $scopedSlots object
  // and when that is passed down this would cause an error
  if (slots && Object.isExtensible(slots)) {
    (slots)._normalized = res;
  }
  def(res, '$stable', isStable);
  def(res, '$key', key);
  def(res, '$hasNormal', hasNormalSlots);
  return res
}

function normalizeScopedSlot(normalSlots, key, fn) {
  var normalized = function () {
    var res = arguments.length ? fn.apply(null, arguments) : fn({});
    res = res && typeof res === 'object' && !Array.isArray(res)
      ? [res] // single vnode
      : normalizeChildren(res);
    return res && (
      res.length === 0 ||
      (res.length === 1 && res[0].isComment) // #9658
    ) ? undefined
      : res
  };
  // this is a slot using the new v-slot syntax without scope. although it is
  // compiled as a scoped slot, render fn users would expect it to be present
  // on this.$slots because the usage is semantically a normal slot.
  if (fn.proxy) {
    Object.defineProperty(normalSlots, key, {
      get: normalized,
      enumerable: true,
      configurable: true
    });
  }
  return normalized
}

function proxyNormalSlot(slots, key) {
  return function () { return slots[key]; }
}

/*  */

/**
 * Runtime helper for rendering v-for lists.
 */
function renderList (
  val,
  render
) {
  var ret, i, l, keys, key;
  if (Array.isArray(val) || typeof val === 'string') {
    ret = new Array(val.length);
    for (i = 0, l = val.length; i < l; i++) {
      ret[i] = render(val[i], i, i, i); // fixed by xxxxxx
    }
  } else if (typeof val === 'number') {
    ret = new Array(val);
    for (i = 0; i < val; i++) {
      ret[i] = render(i + 1, i, i, i); // fixed by xxxxxx
    }
  } else if (isObject(val)) {
    if (hasSymbol && val[Symbol.iterator]) {
      ret = [];
      var iterator = val[Symbol.iterator]();
      var result = iterator.next();
      while (!result.done) {
        ret.push(render(result.value, ret.length, i, i++)); // fixed by xxxxxx
        result = iterator.next();
      }
    } else {
      keys = Object.keys(val);
      ret = new Array(keys.length);
      for (i = 0, l = keys.length; i < l; i++) {
        key = keys[i];
        ret[i] = render(val[key], key, i, i); // fixed by xxxxxx
      }
    }
  }
  if (!isDef(ret)) {
    ret = [];
  }
  (ret)._isVList = true;
  return ret
}

/*  */

/**
 * Runtime helper for rendering <slot>
 */
function renderSlot (
  name,
  fallback,
  props,
  bindObject
) {
  var scopedSlotFn = this.$scopedSlots[name];
  var nodes;
  if (scopedSlotFn) { // scoped slot
    props = props || {};
    if (bindObject) {
      if ( true && !isObject(bindObject)) {
        warn(
          'slot v-bind without argument expects an Object',
          this
        );
      }
      props = extend(extend({}, bindObject), props);
    }
    // fixed by xxxxxx app-plus scopedSlot
    nodes = scopedSlotFn(props, this, props._i) || fallback;
  } else {
    nodes = this.$slots[name] || fallback;
  }

  var target = props && props.slot;
  if (target) {
    return this.$createElement('template', { slot: target }, nodes)
  } else {
    return nodes
  }
}

/*  */

/**
 * Runtime helper for resolving filters
 */
function resolveFilter (id) {
  return resolveAsset(this.$options, 'filters', id, true) || identity
}

/*  */

function isKeyNotMatch (expect, actual) {
  if (Array.isArray(expect)) {
    return expect.indexOf(actual) === -1
  } else {
    return expect !== actual
  }
}

/**
 * Runtime helper for checking keyCodes from config.
 * exposed as Vue.prototype._k
 * passing in eventKeyName as last argument separately for backwards compat
 */
function checkKeyCodes (
  eventKeyCode,
  key,
  builtInKeyCode,
  eventKeyName,
  builtInKeyName
) {
  var mappedKeyCode = config.keyCodes[key] || builtInKeyCode;
  if (builtInKeyName && eventKeyName && !config.keyCodes[key]) {
    return isKeyNotMatch(builtInKeyName, eventKeyName)
  } else if (mappedKeyCode) {
    return isKeyNotMatch(mappedKeyCode, eventKeyCode)
  } else if (eventKeyName) {
    return hyphenate(eventKeyName) !== key
  }
}

/*  */

/**
 * Runtime helper for merging v-bind="object" into a VNode's data.
 */
function bindObjectProps (
  data,
  tag,
  value,
  asProp,
  isSync
) {
  if (value) {
    if (!isObject(value)) {
       true && warn(
        'v-bind without argument expects an Object or Array value',
        this
      );
    } else {
      if (Array.isArray(value)) {
        value = toObject(value);
      }
      var hash;
      var loop = function ( key ) {
        if (
          key === 'class' ||
          key === 'style' ||
          isReservedAttribute(key)
        ) {
          hash = data;
        } else {
          var type = data.attrs && data.attrs.type;
          hash = asProp || config.mustUseProp(tag, type, key)
            ? data.domProps || (data.domProps = {})
            : data.attrs || (data.attrs = {});
        }
        var camelizedKey = camelize(key);
        var hyphenatedKey = hyphenate(key);
        if (!(camelizedKey in hash) && !(hyphenatedKey in hash)) {
          hash[key] = value[key];

          if (isSync) {
            var on = data.on || (data.on = {});
            on[("update:" + key)] = function ($event) {
              value[key] = $event;
            };
          }
        }
      };

      for (var key in value) loop( key );
    }
  }
  return data
}

/*  */

/**
 * Runtime helper for rendering static trees.
 */
function renderStatic (
  index,
  isInFor
) {
  var cached = this._staticTrees || (this._staticTrees = []);
  var tree = cached[index];
  // if has already-rendered static tree and not inside v-for,
  // we can reuse the same tree.
  if (tree && !isInFor) {
    return tree
  }
  // otherwise, render a fresh tree.
  tree = cached[index] = this.$options.staticRenderFns[index].call(
    this._renderProxy,
    null,
    this // for render fns generated for functional component templates
  );
  markStatic(tree, ("__static__" + index), false);
  return tree
}

/**
 * Runtime helper for v-once.
 * Effectively it means marking the node as static with a unique key.
 */
function markOnce (
  tree,
  index,
  key
) {
  markStatic(tree, ("__once__" + index + (key ? ("_" + key) : "")), true);
  return tree
}

function markStatic (
  tree,
  key,
  isOnce
) {
  if (Array.isArray(tree)) {
    for (var i = 0; i < tree.length; i++) {
      if (tree[i] && typeof tree[i] !== 'string') {
        markStaticNode(tree[i], (key + "_" + i), isOnce);
      }
    }
  } else {
    markStaticNode(tree, key, isOnce);
  }
}

function markStaticNode (node, key, isOnce) {
  node.isStatic = true;
  node.key = key;
  node.isOnce = isOnce;
}

/*  */

function bindObjectListeners (data, value) {
  if (value) {
    if (!isPlainObject(value)) {
       true && warn(
        'v-on without argument expects an Object value',
        this
      );
    } else {
      var on = data.on = data.on ? extend({}, data.on) : {};
      for (var key in value) {
        var existing = on[key];
        var ours = value[key];
        on[key] = existing ? [].concat(existing, ours) : ours;
      }
    }
  }
  return data
}

/*  */

function resolveScopedSlots (
  fns, // see flow/vnode
  res,
  // the following are added in 2.6
  hasDynamicKeys,
  contentHashKey
) {
  res = res || { $stable: !hasDynamicKeys };
  for (var i = 0; i < fns.length; i++) {
    var slot = fns[i];
    if (Array.isArray(slot)) {
      resolveScopedSlots(slot, res, hasDynamicKeys);
    } else if (slot) {
      // marker for reverse proxying v-slot without scope on this.$slots
      if (slot.proxy) {
        slot.fn.proxy = true;
      }
      res[slot.key] = slot.fn;
    }
  }
  if (contentHashKey) {
    (res).$key = contentHashKey;
  }
  return res
}

/*  */

function bindDynamicKeys (baseObj, values) {
  for (var i = 0; i < values.length; i += 2) {
    var key = values[i];
    if (typeof key === 'string' && key) {
      baseObj[values[i]] = values[i + 1];
    } else if ( true && key !== '' && key !== null) {
      // null is a special value for explicitly removing a binding
      warn(
        ("Invalid value for dynamic directive argument (expected string or null): " + key),
        this
      );
    }
  }
  return baseObj
}

// helper to dynamically append modifier runtime markers to event names.
// ensure only append when value is already string, otherwise it will be cast
// to string and cause the type check to miss.
function prependModifier (value, symbol) {
  return typeof value === 'string' ? symbol + value : value
}

/*  */

function installRenderHelpers (target) {
  target._o = markOnce;
  target._n = toNumber;
  target._s = toString;
  target._l = renderList;
  target._t = renderSlot;
  target._q = looseEqual;
  target._i = looseIndexOf;
  target._m = renderStatic;
  target._f = resolveFilter;
  target._k = checkKeyCodes;
  target._b = bindObjectProps;
  target._v = createTextVNode;
  target._e = createEmptyVNode;
  target._u = resolveScopedSlots;
  target._g = bindObjectListeners;
  target._d = bindDynamicKeys;
  target._p = prependModifier;
}

/*  */

function FunctionalRenderContext (
  data,
  props,
  children,
  parent,
  Ctor
) {
  var this$1 = this;

  var options = Ctor.options;
  // ensure the createElement function in functional components
  // gets a unique context - this is necessary for correct named slot check
  var contextVm;
  if (hasOwn(parent, '_uid')) {
    contextVm = Object.create(parent);
    // $flow-disable-line
    contextVm._original = parent;
  } else {
    // the context vm passed in is a functional context as well.
    // in this case we want to make sure we are able to get a hold to the
    // real context instance.
    contextVm = parent;
    // $flow-disable-line
    parent = parent._original;
  }
  var isCompiled = isTrue(options._compiled);
  var needNormalization = !isCompiled;

  this.data = data;
  this.props = props;
  this.children = children;
  this.parent = parent;
  this.listeners = data.on || emptyObject;
  this.injections = resolveInject(options.inject, parent);
  this.slots = function () {
    if (!this$1.$slots) {
      normalizeScopedSlots(
        data.scopedSlots,
        this$1.$slots = resolveSlots(children, parent)
      );
    }
    return this$1.$slots
  };

  Object.defineProperty(this, 'scopedSlots', ({
    enumerable: true,
    get: function get () {
      return normalizeScopedSlots(data.scopedSlots, this.slots())
    }
  }));

  // support for compiled functional template
  if (isCompiled) {
    // exposing $options for renderStatic()
    this.$options = options;
    // pre-resolve slots for renderSlot()
    this.$slots = this.slots();
    this.$scopedSlots = normalizeScopedSlots(data.scopedSlots, this.$slots);
  }

  if (options._scopeId) {
    this._c = function (a, b, c, d) {
      var vnode = createElement(contextVm, a, b, c, d, needNormalization);
      if (vnode && !Array.isArray(vnode)) {
        vnode.fnScopeId = options._scopeId;
        vnode.fnContext = parent;
      }
      return vnode
    };
  } else {
    this._c = function (a, b, c, d) { return createElement(contextVm, a, b, c, d, needNormalization); };
  }
}

installRenderHelpers(FunctionalRenderContext.prototype);

function createFunctionalComponent (
  Ctor,
  propsData,
  data,
  contextVm,
  children
) {
  var options = Ctor.options;
  var props = {};
  var propOptions = options.props;
  if (isDef(propOptions)) {
    for (var key in propOptions) {
      props[key] = validateProp(key, propOptions, propsData || emptyObject);
    }
  } else {
    if (isDef(data.attrs)) { mergeProps(props, data.attrs); }
    if (isDef(data.props)) { mergeProps(props, data.props); }
  }

  var renderContext = new FunctionalRenderContext(
    data,
    props,
    children,
    contextVm,
    Ctor
  );

  var vnode = options.render.call(null, renderContext._c, renderContext);

  if (vnode instanceof VNode) {
    return cloneAndMarkFunctionalResult(vnode, data, renderContext.parent, options, renderContext)
  } else if (Array.isArray(vnode)) {
    var vnodes = normalizeChildren(vnode) || [];
    var res = new Array(vnodes.length);
    for (var i = 0; i < vnodes.length; i++) {
      res[i] = cloneAndMarkFunctionalResult(vnodes[i], data, renderContext.parent, options, renderContext);
    }
    return res
  }
}

function cloneAndMarkFunctionalResult (vnode, data, contextVm, options, renderContext) {
  // #7817 clone node before setting fnContext, otherwise if the node is reused
  // (e.g. it was from a cached normal slot) the fnContext causes named slots
  // that should not be matched to match.
  var clone = cloneVNode(vnode);
  clone.fnContext = contextVm;
  clone.fnOptions = options;
  if (true) {
    (clone.devtoolsMeta = clone.devtoolsMeta || {}).renderContext = renderContext;
  }
  if (data.slot) {
    (clone.data || (clone.data = {})).slot = data.slot;
  }
  return clone
}

function mergeProps (to, from) {
  for (var key in from) {
    to[camelize(key)] = from[key];
  }
}

/*  */

/*  */

/*  */

/*  */

// inline hooks to be invoked on component VNodes during patch
var componentVNodeHooks = {
  init: function init (vnode, hydrating) {
    if (
      vnode.componentInstance &&
      !vnode.componentInstance._isDestroyed &&
      vnode.data.keepAlive
    ) {
      // kept-alive components, treat as a patch
      var mountedNode = vnode; // work around flow
      componentVNodeHooks.prepatch(mountedNode, mountedNode);
    } else {
      var child = vnode.componentInstance = createComponentInstanceForVnode(
        vnode,
        activeInstance
      );
      child.$mount(hydrating ? vnode.elm : undefined, hydrating);
    }
  },

  prepatch: function prepatch (oldVnode, vnode) {
    var options = vnode.componentOptions;
    var child = vnode.componentInstance = oldVnode.componentInstance;
    updateChildComponent(
      child,
      options.propsData, // updated props
      options.listeners, // updated listeners
      vnode, // new parent vnode
      options.children // new children
    );
  },

  insert: function insert (vnode) {
    var context = vnode.context;
    var componentInstance = vnode.componentInstance;
    if (!componentInstance._isMounted) {
      callHook(componentInstance, 'onServiceCreated');
      callHook(componentInstance, 'onServiceAttached');
      componentInstance._isMounted = true;
      callHook(componentInstance, 'mounted');
    }
    if (vnode.data.keepAlive) {
      if (context._isMounted) {
        // vue-router#1212
        // During updates, a kept-alive component's child components may
        // change, so directly walking the tree here may call activated hooks
        // on incorrect children. Instead we push them into a queue which will
        // be processed after the whole patch process ended.
        queueActivatedComponent(componentInstance);
      } else {
        activateChildComponent(componentInstance, true /* direct */);
      }
    }
  },

  destroy: function destroy (vnode) {
    var componentInstance = vnode.componentInstance;
    if (!componentInstance._isDestroyed) {
      if (!vnode.data.keepAlive) {
        componentInstance.$destroy();
      } else {
        deactivateChildComponent(componentInstance, true /* direct */);
      }
    }
  }
};

var hooksToMerge = Object.keys(componentVNodeHooks);

function createComponent (
  Ctor,
  data,
  context,
  children,
  tag
) {
  if (isUndef(Ctor)) {
    return
  }

  var baseCtor = context.$options._base;

  // plain options object: turn it into a constructor
  if (isObject(Ctor)) {
    Ctor = baseCtor.extend(Ctor);
  }

  // if at this stage it's not a constructor or an async component factory,
  // reject.
  if (typeof Ctor !== 'function') {
    if (true) {
      warn(("Invalid Component definition: " + (String(Ctor))), context);
    }
    return
  }

  // async component
  var asyncFactory;
  if (isUndef(Ctor.cid)) {
    asyncFactory = Ctor;
    Ctor = resolveAsyncComponent(asyncFactory, baseCtor);
    if (Ctor === undefined) {
      // return a placeholder node for async component, which is rendered
      // as a comment node but preserves all the raw information for the node.
      // the information will be used for async server-rendering and hydration.
      return createAsyncPlaceholder(
        asyncFactory,
        data,
        context,
        children,
        tag
      )
    }
  }

  data = data || {};

  // resolve constructor options in case global mixins are applied after
  // component constructor creation
  resolveConstructorOptions(Ctor);

  // transform component v-model data into props & events
  if (isDef(data.model)) {
    transformModel(Ctor.options, data);
  }

  // extract props
  var propsData = extractPropsFromVNodeData(data, Ctor, tag, context); // fixed by xxxxxx

  // functional component
  if (isTrue(Ctor.options.functional)) {
    return createFunctionalComponent(Ctor, propsData, data, context, children)
  }

  // extract listeners, since these needs to be treated as
  // child component listeners instead of DOM listeners
  var listeners = data.on;
  // replace with listeners with .native modifier
  // so it gets processed during parent component patch.
  data.on = data.nativeOn;

  if (isTrue(Ctor.options.abstract)) {
    // abstract components do not keep anything
    // other than props & listeners & slot

    // work around flow
    var slot = data.slot;
    data = {};
    if (slot) {
      data.slot = slot;
    }
  }

  // install component management hooks onto the placeholder node
  installComponentHooks(data);

  // return a placeholder vnode
  var name = Ctor.options.name || tag;
  var vnode = new VNode(
    ("vue-component-" + (Ctor.cid) + (name ? ("-" + name) : '')),
    data, undefined, undefined, undefined, context,
    { Ctor: Ctor, propsData: propsData, listeners: listeners, tag: tag, children: children },
    asyncFactory
  );

  return vnode
}

function createComponentInstanceForVnode (
  vnode, // we know it's MountedComponentVNode but flow doesn't
  parent // activeInstance in lifecycle state
) {
  var options = {
    _isComponent: true,
    _parentVnode: vnode,
    parent: parent
  };
  // check inline-template render functions
  var inlineTemplate = vnode.data.inlineTemplate;
  if (isDef(inlineTemplate)) {
    options.render = inlineTemplate.render;
    options.staticRenderFns = inlineTemplate.staticRenderFns;
  }
  return new vnode.componentOptions.Ctor(options)
}

function installComponentHooks (data) {
  var hooks = data.hook || (data.hook = {});
  for (var i = 0; i < hooksToMerge.length; i++) {
    var key = hooksToMerge[i];
    var existing = hooks[key];
    var toMerge = componentVNodeHooks[key];
    if (existing !== toMerge && !(existing && existing._merged)) {
      hooks[key] = existing ? mergeHook$1(toMerge, existing) : toMerge;
    }
  }
}

function mergeHook$1 (f1, f2) {
  var merged = function (a, b) {
    // flow complains about extra args which is why we use any
    f1(a, b);
    f2(a, b);
  };
  merged._merged = true;
  return merged
}

// transform component v-model info (value and callback) into
// prop and event handler respectively.
function transformModel (options, data) {
  var prop = (options.model && options.model.prop) || 'value';
  var event = (options.model && options.model.event) || 'input'
  ;(data.attrs || (data.attrs = {}))[prop] = data.model.value;
  var on = data.on || (data.on = {});
  var existing = on[event];
  var callback = data.model.callback;
  if (isDef(existing)) {
    if (
      Array.isArray(existing)
        ? existing.indexOf(callback) === -1
        : existing !== callback
    ) {
      on[event] = [callback].concat(existing);
    }
  } else {
    on[event] = callback;
  }
}

/*  */

var SIMPLE_NORMALIZE = 1;
var ALWAYS_NORMALIZE = 2;

// wrapper function for providing a more flexible interface
// without getting yelled at by flow
function createElement (
  context,
  tag,
  data,
  children,
  normalizationType,
  alwaysNormalize
) {
  if (Array.isArray(data) || isPrimitive(data)) {
    normalizationType = children;
    children = data;
    data = undefined;
  }
  if (isTrue(alwaysNormalize)) {
    normalizationType = ALWAYS_NORMALIZE;
  }
  return _createElement(context, tag, data, children, normalizationType)
}

function _createElement (
  context,
  tag,
  data,
  children,
  normalizationType
) {
  if (isDef(data) && isDef((data).__ob__)) {
     true && warn(
      "Avoid using observed data object as vnode data: " + (JSON.stringify(data)) + "\n" +
      'Always create fresh vnode data objects in each render!',
      context
    );
    return createEmptyVNode()
  }
  // object syntax in v-bind
  if (isDef(data) && isDef(data.is)) {
    tag = data.is;
  }
  if (!tag) {
    // in case of component :is set to falsy value
    return createEmptyVNode()
  }
  // warn against non-primitive key
  if ( true &&
    isDef(data) && isDef(data.key) && !isPrimitive(data.key)
  ) {
    {
      warn(
        'Avoid using non-primitive value as key, ' +
        'use string/number value instead.',
        context
      );
    }
  }
  // support single function children as default scoped slot
  if (Array.isArray(children) &&
    typeof children[0] === 'function'
  ) {
    data = data || {};
    data.scopedSlots = { default: children[0] };
    children.length = 0;
  }
  if (normalizationType === ALWAYS_NORMALIZE) {
    children = normalizeChildren(children);
  } else if (normalizationType === SIMPLE_NORMALIZE) {
    children = simpleNormalizeChildren(children);
  }
  var vnode, ns;
  if (typeof tag === 'string') {
    var Ctor;
    ns = (context.$vnode && context.$vnode.ns) || config.getTagNamespace(tag);
    if (config.isReservedTag(tag)) {
      // platform built-in elements
      if ( true && isDef(data) && isDef(data.nativeOn)) {
        warn(
          ("The .native modifier for v-on is only valid on components but it was used on <" + tag + ">."),
          context
        );
      }
      vnode = new VNode(
        config.parsePlatformTagName(tag), data, children,
        undefined, undefined, context
      );
    } else if ((!data || !data.pre) && isDef(Ctor = resolveAsset(context.$options, 'components', tag))) {
      // component
      vnode = createComponent(Ctor, data, context, children, tag);
    } else {
      // unknown or unlisted namespaced elements
      // check at runtime because it may get assigned a namespace when its
      // parent normalizes children
      vnode = new VNode(
        tag, data, children,
        undefined, undefined, context
      );
    }
  } else {
    // direct component options / constructor
    vnode = createComponent(tag, data, context, children);
  }
  if (Array.isArray(vnode)) {
    return vnode
  } else if (isDef(vnode)) {
    if (isDef(ns)) { applyNS(vnode, ns); }
    if (isDef(data)) { registerDeepBindings(data); }
    return vnode
  } else {
    return createEmptyVNode()
  }
}

function applyNS (vnode, ns, force) {
  vnode.ns = ns;
  if (vnode.tag === 'foreignObject') {
    // use default namespace inside foreignObject
    ns = undefined;
    force = true;
  }
  if (isDef(vnode.children)) {
    for (var i = 0, l = vnode.children.length; i < l; i++) {
      var child = vnode.children[i];
      if (isDef(child.tag) && (
        isUndef(child.ns) || (isTrue(force) && child.tag !== 'svg'))) {
        applyNS(child, ns, force);
      }
    }
  }
}

// ref #5318
// necessary to ensure parent re-render when deep bindings like :style and
// :class are used on slot nodes
function registerDeepBindings (data) {
  if (isObject(data.style)) {
    traverse(data.style);
  }
  if (isObject(data.class)) {
    traverse(data.class);
  }
}

/*  */

function initRender (vm) {
  vm._vnode = null; // the root of the child tree
  vm._staticTrees = null; // v-once cached trees
  var options = vm.$options;
  var parentVnode = vm.$vnode = options._parentVnode; // the placeholder node in parent tree
  var renderContext = parentVnode && parentVnode.context;
  vm.$slots = resolveSlots(options._renderChildren, renderContext);
  vm.$scopedSlots = emptyObject;
  // bind the createElement fn to this instance
  // so that we get proper render context inside it.
  // args order: tag, data, children, normalizationType, alwaysNormalize
  // internal version is used by render functions compiled from templates
  vm._c = function (a, b, c, d) { return createElement(vm, a, b, c, d, false); };
  // normalization is always applied for the public version, used in
  // user-written render functions.
  vm.$createElement = function (a, b, c, d) { return createElement(vm, a, b, c, d, true); };

  // $attrs & $listeners are exposed for easier HOC creation.
  // they need to be reactive so that HOCs using them are always updated
  var parentData = parentVnode && parentVnode.data;

  /* istanbul ignore else */
  if (true) {
    defineReactive$$1(vm, '$attrs', parentData && parentData.attrs || emptyObject, function () {
      !isUpdatingChildComponent && warn("$attrs is readonly.", vm);
    }, true);
    defineReactive$$1(vm, '$listeners', options._parentListeners || emptyObject, function () {
      !isUpdatingChildComponent && warn("$listeners is readonly.", vm);
    }, true);
  } else {}
}

var currentRenderingInstance = null;

function renderMixin (Vue) {
  // install runtime convenience helpers
  installRenderHelpers(Vue.prototype);

  Vue.prototype.$nextTick = function (fn) {
    return nextTick(fn, this)
  };

  Vue.prototype._render = function () {
    var vm = this;
    var ref = vm.$options;
    var render = ref.render;
    var _parentVnode = ref._parentVnode;

    if (_parentVnode) {
      vm.$scopedSlots = normalizeScopedSlots(
        _parentVnode.data.scopedSlots,
        vm.$slots,
        vm.$scopedSlots
      );
    }

    // set parent vnode. this allows render functions to have access
    // to the data on the placeholder node.
    vm.$vnode = _parentVnode;
    // render self
    var vnode;
    try {
      // There's no need to maintain a stack because all render fns are called
      // separately from one another. Nested component's render fns are called
      // when parent component is patched.
      currentRenderingInstance = vm;
      vnode = render.call(vm._renderProxy, vm.$createElement);
    } catch (e) {
      handleError(e, vm, "render");
      // return error render result,
      // or previous vnode to prevent render error causing blank component
      /* istanbul ignore else */
      if ( true && vm.$options.renderError) {
        try {
          vnode = vm.$options.renderError.call(vm._renderProxy, vm.$createElement, e);
        } catch (e) {
          handleError(e, vm, "renderError");
          vnode = vm._vnode;
        }
      } else {
        vnode = vm._vnode;
      }
    } finally {
      currentRenderingInstance = null;
    }
    // if the returned array contains only a single node, allow it
    if (Array.isArray(vnode) && vnode.length === 1) {
      vnode = vnode[0];
    }
    // return empty vnode in case the render function errored out
    if (!(vnode instanceof VNode)) {
      if ( true && Array.isArray(vnode)) {
        warn(
          'Multiple root nodes returned from render function. Render function ' +
          'should return a single root node.',
          vm
        );
      }
      vnode = createEmptyVNode();
    }
    // set parent
    vnode.parent = _parentVnode;
    return vnode
  };
}

/*  */

function ensureCtor (comp, base) {
  if (
    comp.__esModule ||
    (hasSymbol && comp[Symbol.toStringTag] === 'Module')
  ) {
    comp = comp.default;
  }
  return isObject(comp)
    ? base.extend(comp)
    : comp
}

function createAsyncPlaceholder (
  factory,
  data,
  context,
  children,
  tag
) {
  var node = createEmptyVNode();
  node.asyncFactory = factory;
  node.asyncMeta = { data: data, context: context, children: children, tag: tag };
  return node
}

function resolveAsyncComponent (
  factory,
  baseCtor
) {
  if (isTrue(factory.error) && isDef(factory.errorComp)) {
    return factory.errorComp
  }

  if (isDef(factory.resolved)) {
    return factory.resolved
  }

  var owner = currentRenderingInstance;
  if (owner && isDef(factory.owners) && factory.owners.indexOf(owner) === -1) {
    // already pending
    factory.owners.push(owner);
  }

  if (isTrue(factory.loading) && isDef(factory.loadingComp)) {
    return factory.loadingComp
  }

  if (owner && !isDef(factory.owners)) {
    var owners = factory.owners = [owner];
    var sync = true;
    var timerLoading = null;
    var timerTimeout = null

    ;(owner).$on('hook:destroyed', function () { return remove(owners, owner); });

    var forceRender = function (renderCompleted) {
      for (var i = 0, l = owners.length; i < l; i++) {
        (owners[i]).$forceUpdate();
      }

      if (renderCompleted) {
        owners.length = 0;
        if (timerLoading !== null) {
          clearTimeout(timerLoading);
          timerLoading = null;
        }
        if (timerTimeout !== null) {
          clearTimeout(timerTimeout);
          timerTimeout = null;
        }
      }
    };

    var resolve = once(function (res) {
      // cache resolved
      factory.resolved = ensureCtor(res, baseCtor);
      // invoke callbacks only if this is not a synchronous resolve
      // (async resolves are shimmed as synchronous during SSR)
      if (!sync) {
        forceRender(true);
      } else {
        owners.length = 0;
      }
    });

    var reject = once(function (reason) {
       true && warn(
        "Failed to resolve async component: " + (String(factory)) +
        (reason ? ("\nReason: " + reason) : '')
      );
      if (isDef(factory.errorComp)) {
        factory.error = true;
        forceRender(true);
      }
    });

    var res = factory(resolve, reject);

    if (isObject(res)) {
      if (isPromise(res)) {
        // () => Promise
        if (isUndef(factory.resolved)) {
          res.then(resolve, reject);
        }
      } else if (isPromise(res.component)) {
        res.component.then(resolve, reject);

        if (isDef(res.error)) {
          factory.errorComp = ensureCtor(res.error, baseCtor);
        }

        if (isDef(res.loading)) {
          factory.loadingComp = ensureCtor(res.loading, baseCtor);
          if (res.delay === 0) {
            factory.loading = true;
          } else {
            timerLoading = setTimeout(function () {
              timerLoading = null;
              if (isUndef(factory.resolved) && isUndef(factory.error)) {
                factory.loading = true;
                forceRender(false);
              }
            }, res.delay || 200);
          }
        }

        if (isDef(res.timeout)) {
          timerTimeout = setTimeout(function () {
            timerTimeout = null;
            if (isUndef(factory.resolved)) {
              reject(
                 true
                  ? ("timeout (" + (res.timeout) + "ms)")
                  : undefined
              );
            }
          }, res.timeout);
        }
      }
    }

    sync = false;
    // return in case resolved synchronously
    return factory.loading
      ? factory.loadingComp
      : factory.resolved
  }
}

/*  */

function isAsyncPlaceholder (node) {
  return node.isComment && node.asyncFactory
}

/*  */

function getFirstComponentChild (children) {
  if (Array.isArray(children)) {
    for (var i = 0; i < children.length; i++) {
      var c = children[i];
      if (isDef(c) && (isDef(c.componentOptions) || isAsyncPlaceholder(c))) {
        return c
      }
    }
  }
}

/*  */

/*  */

function initEvents (vm) {
  vm._events = Object.create(null);
  vm._hasHookEvent = false;
  // init parent attached events
  var listeners = vm.$options._parentListeners;
  if (listeners) {
    updateComponentListeners(vm, listeners);
  }
}

var target;

function add (event, fn) {
  target.$on(event, fn);
}

function remove$1 (event, fn) {
  target.$off(event, fn);
}

function createOnceHandler (event, fn) {
  var _target = target;
  return function onceHandler () {
    var res = fn.apply(null, arguments);
    if (res !== null) {
      _target.$off(event, onceHandler);
    }
  }
}

function updateComponentListeners (
  vm,
  listeners,
  oldListeners
) {
  target = vm;
  updateListeners(listeners, oldListeners || {}, add, remove$1, createOnceHandler, vm);
  target = undefined;
}

function eventsMixin (Vue) {
  var hookRE = /^hook:/;
  Vue.prototype.$on = function (event, fn) {
    var vm = this;
    if (Array.isArray(event)) {
      for (var i = 0, l = event.length; i < l; i++) {
        vm.$on(event[i], fn);
      }
    } else {
      (vm._events[event] || (vm._events[event] = [])).push(fn);
      // optimize hook:event cost by using a boolean flag marked at registration
      // instead of a hash lookup
      if (hookRE.test(event)) {
        vm._hasHookEvent = true;
      }
    }
    return vm
  };

  Vue.prototype.$once = function (event, fn) {
    var vm = this;
    function on () {
      vm.$off(event, on);
      fn.apply(vm, arguments);
    }
    on.fn = fn;
    vm.$on(event, on);
    return vm
  };

  Vue.prototype.$off = function (event, fn) {
    var vm = this;
    // all
    if (!arguments.length) {
      vm._events = Object.create(null);
      return vm
    }
    // array of events
    if (Array.isArray(event)) {
      for (var i$1 = 0, l = event.length; i$1 < l; i$1++) {
        vm.$off(event[i$1], fn);
      }
      return vm
    }
    // specific event
    var cbs = vm._events[event];
    if (!cbs) {
      return vm
    }
    if (!fn) {
      vm._events[event] = null;
      return vm
    }
    // specific handler
    var cb;
    var i = cbs.length;
    while (i--) {
      cb = cbs[i];
      if (cb === fn || cb.fn === fn) {
        cbs.splice(i, 1);
        break
      }
    }
    return vm
  };

  Vue.prototype.$emit = function (event) {
    var vm = this;
    if (true) {
      var lowerCaseEvent = event.toLowerCase();
      if (lowerCaseEvent !== event && vm._events[lowerCaseEvent]) {
        tip(
          "Event \"" + lowerCaseEvent + "\" is emitted in component " +
          (formatComponentName(vm)) + " but the handler is registered for \"" + event + "\". " +
          "Note that HTML attributes are case-insensitive and you cannot use " +
          "v-on to listen to camelCase events when using in-DOM templates. " +
          "You should probably use \"" + (hyphenate(event)) + "\" instead of \"" + event + "\"."
        );
      }
    }
    var cbs = vm._events[event];
    if (cbs) {
      cbs = cbs.length > 1 ? toArray(cbs) : cbs;
      var args = toArray(arguments, 1);
      var info = "event handler for \"" + event + "\"";
      for (var i = 0, l = cbs.length; i < l; i++) {
        invokeWithErrorHandling(cbs[i], vm, args, vm, info);
      }
    }
    return vm
  };
}

/*  */

var activeInstance = null;
var isUpdatingChildComponent = false;

function setActiveInstance(vm) {
  var prevActiveInstance = activeInstance;
  activeInstance = vm;
  return function () {
    activeInstance = prevActiveInstance;
  }
}

function initLifecycle (vm) {
  var options = vm.$options;

  // locate first non-abstract parent
  var parent = options.parent;
  if (parent && !options.abstract) {
    while (parent.$options.abstract && parent.$parent) {
      parent = parent.$parent;
    }
    parent.$children.push(vm);
  }

  vm.$parent = parent;
  vm.$root = parent ? parent.$root : vm;

  vm.$children = [];
  vm.$refs = {};

  vm._watcher = null;
  vm._inactive = null;
  vm._directInactive = false;
  vm._isMounted = false;
  vm._isDestroyed = false;
  vm._isBeingDestroyed = false;
}

function lifecycleMixin (Vue) {
  Vue.prototype._update = function (vnode, hydrating) {
    var vm = this;
    var prevEl = vm.$el;
    var prevVnode = vm._vnode;
    var restoreActiveInstance = setActiveInstance(vm);
    vm._vnode = vnode;
    // Vue.prototype.__patch__ is injected in entry points
    // based on the rendering backend used.
    if (!prevVnode) {
      // initial render
      vm.$el = vm.__patch__(vm.$el, vnode, hydrating, false /* removeOnly */);
    } else {
      // updates
      vm.$el = vm.__patch__(prevVnode, vnode);
    }
    restoreActiveInstance();
    // update __vue__ reference
    if (prevEl) {
      prevEl.__vue__ = null;
    }
    if (vm.$el) {
      vm.$el.__vue__ = vm;
    }
    // if parent is an HOC, update its $el as well
    if (vm.$vnode && vm.$parent && vm.$vnode === vm.$parent._vnode) {
      vm.$parent.$el = vm.$el;
    }
    // updated hook is called by the scheduler to ensure that children are
    // updated in a parent's updated hook.
  };

  Vue.prototype.$forceUpdate = function () {
    var vm = this;
    if (vm._watcher) {
      vm._watcher.update();
    }
  };

  Vue.prototype.$destroy = function () {
    var vm = this;
    if (vm._isBeingDestroyed) {
      return
    }
    callHook(vm, 'beforeDestroy');
    vm._isBeingDestroyed = true;
    // remove self from parent
    var parent = vm.$parent;
    if (parent && !parent._isBeingDestroyed && !vm.$options.abstract) {
      remove(parent.$children, vm);
    }
    // teardown watchers
    if (vm._watcher) {
      vm._watcher.teardown();
    }
    var i = vm._watchers.length;
    while (i--) {
      vm._watchers[i].teardown();
    }
    // remove reference from data ob
    // frozen object may not have observer.
    if (vm._data.__ob__) {
      vm._data.__ob__.vmCount--;
    }
    // call the last hook...
    vm._isDestroyed = true;
    // invoke destroy hooks on current rendered tree
    vm.__patch__(vm._vnode, null);
    // fire destroyed hook
    callHook(vm, 'destroyed');
    // turn off all instance listeners.
    vm.$off();
    // remove __vue__ reference
    if (vm.$el) {
      vm.$el.__vue__ = null;
    }
    // release circular reference (#6759)
    if (vm.$vnode) {
      vm.$vnode.parent = null;
    }
  };
}

function updateChildComponent (
  vm,
  propsData,
  listeners,
  parentVnode,
  renderChildren
) {
  if (true) {
    isUpdatingChildComponent = true;
  }

  // determine whether component has slot children
  // we need to do this before overwriting $options._renderChildren.

  // check if there are dynamic scopedSlots (hand-written or compiled but with
  // dynamic slot names). Static scoped slots compiled from template has the
  // "$stable" marker.
  var newScopedSlots = parentVnode.data.scopedSlots;
  var oldScopedSlots = vm.$scopedSlots;
  var hasDynamicScopedSlot = !!(
    (newScopedSlots && !newScopedSlots.$stable) ||
    (oldScopedSlots !== emptyObject && !oldScopedSlots.$stable) ||
    (newScopedSlots && vm.$scopedSlots.$key !== newScopedSlots.$key)
  );

  // Any static slot children from the parent may have changed during parent's
  // update. Dynamic scoped slots may also have changed. In such cases, a forced
  // update is necessary to ensure correctness.
  var needsForceUpdate = !!(
    renderChildren ||               // has new static slots
    vm.$options._renderChildren ||  // has old static slots
    hasDynamicScopedSlot
  );

  vm.$options._parentVnode = parentVnode;
  vm.$vnode = parentVnode; // update vm's placeholder node without re-render

  if (vm._vnode) { // update child tree's parent
    vm._vnode.parent = parentVnode;
  }
  vm.$options._renderChildren = renderChildren;

  // update $attrs and $listeners hash
  // these are also reactive so they may trigger child update if the child
  // used them during render
  vm.$attrs = parentVnode.data.attrs || emptyObject;
  vm.$listeners = listeners || emptyObject;

  // update props
  if (propsData && vm.$options.props) {
    toggleObserving(false);
    var props = vm._props;
    var propKeys = vm.$options._propKeys || [];
    for (var i = 0; i < propKeys.length; i++) {
      var key = propKeys[i];
      var propOptions = vm.$options.props; // wtf flow?
      props[key] = validateProp(key, propOptions, propsData, vm);
    }
    toggleObserving(true);
    // keep a copy of raw propsData
    vm.$options.propsData = propsData;
  }
  
  // fixed by xxxxxx update properties(mp runtime)
  vm._$updateProperties && vm._$updateProperties(vm);
  
  // update listeners
  listeners = listeners || emptyObject;
  var oldListeners = vm.$options._parentListeners;
  vm.$options._parentListeners = listeners;
  updateComponentListeners(vm, listeners, oldListeners);

  // resolve slots + force update if has children
  if (needsForceUpdate) {
    vm.$slots = resolveSlots(renderChildren, parentVnode.context);
    vm.$forceUpdate();
  }

  if (true) {
    isUpdatingChildComponent = false;
  }
}

function isInInactiveTree (vm) {
  while (vm && (vm = vm.$parent)) {
    if (vm._inactive) { return true }
  }
  return false
}

function activateChildComponent (vm, direct) {
  if (direct) {
    vm._directInactive = false;
    if (isInInactiveTree(vm)) {
      return
    }
  } else if (vm._directInactive) {
    return
  }
  if (vm._inactive || vm._inactive === null) {
    vm._inactive = false;
    for (var i = 0; i < vm.$children.length; i++) {
      activateChildComponent(vm.$children[i]);
    }
    callHook(vm, 'activated');
  }
}

function deactivateChildComponent (vm, direct) {
  if (direct) {
    vm._directInactive = true;
    if (isInInactiveTree(vm)) {
      return
    }
  }
  if (!vm._inactive) {
    vm._inactive = true;
    for (var i = 0; i < vm.$children.length; i++) {
      deactivateChildComponent(vm.$children[i]);
    }
    callHook(vm, 'deactivated');
  }
}

function callHook (vm, hook) {
  // #7573 disable dep collection when invoking lifecycle hooks
  pushTarget();
  var handlers = vm.$options[hook];
  var info = hook + " hook";
  if (handlers) {
    for (var i = 0, j = handlers.length; i < j; i++) {
      invokeWithErrorHandling(handlers[i], vm, null, vm, info);
    }
  }
  if (vm._hasHookEvent) {
    vm.$emit('hook:' + hook);
  }
  popTarget();
}

/*  */

var MAX_UPDATE_COUNT = 100;

var queue = [];
var activatedChildren = [];
var has = {};
var circular = {};
var waiting = false;
var flushing = false;
var index = 0;

/**
 * Reset the scheduler's state.
 */
function resetSchedulerState () {
  index = queue.length = activatedChildren.length = 0;
  has = {};
  if (true) {
    circular = {};
  }
  waiting = flushing = false;
}

// Async edge case #6566 requires saving the timestamp when event listeners are
// attached. However, calling performance.now() has a perf overhead especially
// if the page has thousands of event listeners. Instead, we take a timestamp
// every time the scheduler flushes and use that for all event listeners
// attached during that flush.
var currentFlushTimestamp = 0;

// Async edge case fix requires storing an event listener's attach timestamp.
var getNow = Date.now;

// Determine what event timestamp the browser is using. Annoyingly, the
// timestamp can either be hi-res (relative to page load) or low-res
// (relative to UNIX epoch), so in order to compare time we have to use the
// same timestamp type when saving the flush timestamp.
// All IE versions use low-res event timestamps, and have problematic clock
// implementations (#9632)
if (inBrowser && !isIE) {
  var performance = window.performance;
  if (
    performance &&
    typeof performance.now === 'function' &&
    getNow() > document.createEvent('Event').timeStamp
  ) {
    // if the event timestamp, although evaluated AFTER the Date.now(), is
    // smaller than it, it means the event is using a hi-res timestamp,
    // and we need to use the hi-res version for event listener timestamps as
    // well.
    getNow = function () { return performance.now(); };
  }
}

/**
 * Flush both queues and run the watchers.
 */
function flushSchedulerQueue () {
  currentFlushTimestamp = getNow();
  flushing = true;
  var watcher, id;

  // Sort queue before flush.
  // This ensures that:
  // 1. Components are updated from parent to child. (because parent is always
  //    created before the child)
  // 2. A component's user watchers are run before its render watcher (because
  //    user watchers are created before the render watcher)
  // 3. If a component is destroyed during a parent component's watcher run,
  //    its watchers can be skipped.
  queue.sort(function (a, b) { return a.id - b.id; });

  // do not cache length because more watchers might be pushed
  // as we run existing watchers
  for (index = 0; index < queue.length; index++) {
    watcher = queue[index];
    if (watcher.before) {
      watcher.before();
    }
    id = watcher.id;
    has[id] = null;
    watcher.run();
    // in dev build, check and stop circular updates.
    if ( true && has[id] != null) {
      circular[id] = (circular[id] || 0) + 1;
      if (circular[id] > MAX_UPDATE_COUNT) {
        warn(
          'You may have an infinite update loop ' + (
            watcher.user
              ? ("in watcher with expression \"" + (watcher.expression) + "\"")
              : "in a component render function."
          ),
          watcher.vm
        );
        break
      }
    }
  }

  // keep copies of post queues before resetting state
  var activatedQueue = activatedChildren.slice();
  var updatedQueue = queue.slice();

  resetSchedulerState();

  // call component updated and activated hooks
  callActivatedHooks(activatedQueue);
  callUpdatedHooks(updatedQueue);

  // devtool hook
  /* istanbul ignore if */
  if (devtools && config.devtools) {
    devtools.emit('flush');
  }
}

function callUpdatedHooks (queue) {
  var i = queue.length;
  while (i--) {
    var watcher = queue[i];
    var vm = watcher.vm;
    if (vm._watcher === watcher && vm._isMounted && !vm._isDestroyed) {
      callHook(vm, 'updated');
    }
  }
}

/**
 * Queue a kept-alive component that was activated during patch.
 * The queue will be processed after the entire tree has been patched.
 */
function queueActivatedComponent (vm) {
  // setting _inactive to false here so that a render function can
  // rely on checking whether it's in an inactive tree (e.g. router-view)
  vm._inactive = false;
  activatedChildren.push(vm);
}

function callActivatedHooks (queue) {
  for (var i = 0; i < queue.length; i++) {
    queue[i]._inactive = true;
    activateChildComponent(queue[i], true /* true */);
  }
}

/**
 * Push a watcher into the watcher queue.
 * Jobs with duplicate IDs will be skipped unless it's
 * pushed when the queue is being flushed.
 */
function queueWatcher (watcher) {
  var id = watcher.id;
  if (has[id] == null) {
    has[id] = true;
    if (!flushing) {
      queue.push(watcher);
    } else {
      // if already flushing, splice the watcher based on its id
      // if already past its id, it will be run next immediately.
      var i = queue.length - 1;
      while (i > index && queue[i].id > watcher.id) {
        i--;
      }
      queue.splice(i + 1, 0, watcher);
    }
    // queue the flush
    if (!waiting) {
      waiting = true;

      if ( true && !config.async) {
        flushSchedulerQueue();
        return
      }
      nextTick(flushSchedulerQueue);
    }
  }
}

/*  */



var uid$2 = 0;

/**
 * A watcher parses an expression, collects dependencies,
 * and fires callback when the expression value changes.
 * This is used for both the $watch() api and directives.
 */
var Watcher = function Watcher (
  vm,
  expOrFn,
  cb,
  options,
  isRenderWatcher
) {
  this.vm = vm;
  if (isRenderWatcher) {
    vm._watcher = this;
  }
  vm._watchers.push(this);
  // options
  if (options) {
    this.deep = !!options.deep;
    this.user = !!options.user;
    this.lazy = !!options.lazy;
    this.sync = !!options.sync;
    this.before = options.before;
  } else {
    this.deep = this.user = this.lazy = this.sync = false;
  }
  this.cb = cb;
  this.id = ++uid$2; // uid for batching
  this.active = true;
  this.dirty = this.lazy; // for lazy watchers
  this.deps = [];
  this.newDeps = [];
  this.depIds = new _Set();
  this.newDepIds = new _Set();
  this.expression =  true
    ? expOrFn.toString()
    : undefined;
  // parse expression for getter
  if (typeof expOrFn === 'function') {
    this.getter = expOrFn;
  } else {
    this.getter = parsePath(expOrFn);
    if (!this.getter) {
      this.getter = noop;
       true && warn(
        "Failed watching path: \"" + expOrFn + "\" " +
        'Watcher only accepts simple dot-delimited paths. ' +
        'For full control, use a function instead.',
        vm
      );
    }
  }
  this.value = this.lazy
    ? undefined
    : this.get();
};

/**
 * Evaluate the getter, and re-collect dependencies.
 */
Watcher.prototype.get = function get () {
  pushTarget(this);
  var value;
  var vm = this.vm;
  try {
    value = this.getter.call(vm, vm);
  } catch (e) {
    if (this.user) {
      handleError(e, vm, ("getter for watcher \"" + (this.expression) + "\""));
    } else {
      throw e
    }
  } finally {
    // "touch" every property so they are all tracked as
    // dependencies for deep watching
    if (this.deep) {
      traverse(value);
    }
    popTarget();
    this.cleanupDeps();
  }
  return value
};

/**
 * Add a dependency to this directive.
 */
Watcher.prototype.addDep = function addDep (dep) {
  var id = dep.id;
  if (!this.newDepIds.has(id)) {
    this.newDepIds.add(id);
    this.newDeps.push(dep);
    if (!this.depIds.has(id)) {
      dep.addSub(this);
    }
  }
};

/**
 * Clean up for dependency collection.
 */
Watcher.prototype.cleanupDeps = function cleanupDeps () {
  var i = this.deps.length;
  while (i--) {
    var dep = this.deps[i];
    if (!this.newDepIds.has(dep.id)) {
      dep.removeSub(this);
    }
  }
  var tmp = this.depIds;
  this.depIds = this.newDepIds;
  this.newDepIds = tmp;
  this.newDepIds.clear();
  tmp = this.deps;
  this.deps = this.newDeps;
  this.newDeps = tmp;
  this.newDeps.length = 0;
};

/**
 * Subscriber interface.
 * Will be called when a dependency changes.
 */
Watcher.prototype.update = function update () {
  /* istanbul ignore else */
  if (this.lazy) {
    this.dirty = true;
  } else if (this.sync) {
    this.run();
  } else {
    queueWatcher(this);
  }
};

/**
 * Scheduler job interface.
 * Will be called by the scheduler.
 */
Watcher.prototype.run = function run () {
  if (this.active) {
    var value = this.get();
    if (
      value !== this.value ||
      // Deep watchers and watchers on Object/Arrays should fire even
      // when the value is the same, because the value may
      // have mutated.
      isObject(value) ||
      this.deep
    ) {
      // set new value
      var oldValue = this.value;
      this.value = value;
      if (this.user) {
        try {
          this.cb.call(this.vm, value, oldValue);
        } catch (e) {
          handleError(e, this.vm, ("callback for watcher \"" + (this.expression) + "\""));
        }
      } else {
        this.cb.call(this.vm, value, oldValue);
      }
    }
  }
};

/**
 * Evaluate the value of the watcher.
 * This only gets called for lazy watchers.
 */
Watcher.prototype.evaluate = function evaluate () {
  this.value = this.get();
  this.dirty = false;
};

/**
 * Depend on all deps collected by this watcher.
 */
Watcher.prototype.depend = function depend () {
  var i = this.deps.length;
  while (i--) {
    this.deps[i].depend();
  }
};

/**
 * Remove self from all dependencies' subscriber list.
 */
Watcher.prototype.teardown = function teardown () {
  if (this.active) {
    // remove self from vm's watcher list
    // this is a somewhat expensive operation so we skip it
    // if the vm is being destroyed.
    if (!this.vm._isBeingDestroyed) {
      remove(this.vm._watchers, this);
    }
    var i = this.deps.length;
    while (i--) {
      this.deps[i].removeSub(this);
    }
    this.active = false;
  }
};

/*  */

var sharedPropertyDefinition = {
  enumerable: true,
  configurable: true,
  get: noop,
  set: noop
};

function proxy (target, sourceKey, key) {
  sharedPropertyDefinition.get = function proxyGetter () {
    return this[sourceKey][key]
  };
  sharedPropertyDefinition.set = function proxySetter (val) {
    this[sourceKey][key] = val;
  };
  Object.defineProperty(target, key, sharedPropertyDefinition);
}

function initState (vm) {
  vm._watchers = [];
  var opts = vm.$options;
  if (opts.props) { initProps(vm, opts.props); }
  if (opts.methods) { initMethods(vm, opts.methods); }
  if (opts.data) {
    initData(vm);
  } else {
    observe(vm._data = {}, true /* asRootData */);
  }
  if (opts.computed) { initComputed(vm, opts.computed); }
  if (opts.watch && opts.watch !== nativeWatch) {
    initWatch(vm, opts.watch);
  }
}

function initProps (vm, propsOptions) {
  var propsData = vm.$options.propsData || {};
  var props = vm._props = {};
  // cache prop keys so that future props updates can iterate using Array
  // instead of dynamic object key enumeration.
  var keys = vm.$options._propKeys = [];
  var isRoot = !vm.$parent;
  // root instance props should be converted
  if (!isRoot) {
    toggleObserving(false);
  }
  var loop = function ( key ) {
    keys.push(key);
    var value = validateProp(key, propsOptions, propsData, vm);
    /* istanbul ignore else */
    if (true) {
      var hyphenatedKey = hyphenate(key);
      if (isReservedAttribute(hyphenatedKey) ||
          config.isReservedAttr(hyphenatedKey)) {
        warn(
          ("\"" + hyphenatedKey + "\" is a reserved attribute and cannot be used as component prop."),
          vm
        );
      }
      defineReactive$$1(props, key, value, function () {
        if (!isRoot && !isUpdatingChildComponent) {
          {
            if(vm.mpHost === 'mp-baidu' || vm.mpHost === 'mp-kuaishou'){//百度、快手 observer 在 setData callback 之后触发，直接忽略该 warn
                return
            }
            //fixed by xxxxxx __next_tick_pending,uni://form-field 时不告警
            if(
                key === 'value' && 
                Array.isArray(vm.$options.behaviors) &&
                vm.$options.behaviors.indexOf('uni://form-field') !== -1
              ){
              return
            }
            if(vm._getFormData){
              return
            }
            var $parent = vm.$parent;
            while($parent){
              if($parent.__next_tick_pending){
                return  
              }
              $parent = $parent.$parent;
            }
          }
          warn(
            "Avoid mutating a prop directly since the value will be " +
            "overwritten whenever the parent component re-renders. " +
            "Instead, use a data or computed property based on the prop's " +
            "value. Prop being mutated: \"" + key + "\"",
            vm
          );
        }
      });
    } else {}
    // static props are already proxied on the component's prototype
    // during Vue.extend(). We only need to proxy props defined at
    // instantiation here.
    if (!(key in vm)) {
      proxy(vm, "_props", key);
    }
  };

  for (var key in propsOptions) loop( key );
  toggleObserving(true);
}

function initData (vm) {
  var data = vm.$options.data;
  data = vm._data = typeof data === 'function'
    ? getData(data, vm)
    : data || {};
  if (!isPlainObject(data)) {
    data = {};
     true && warn(
      'data functions should return an object:\n' +
      'https://vuejs.org/v2/guide/components.html#data-Must-Be-a-Function',
      vm
    );
  }
  // proxy data on instance
  var keys = Object.keys(data);
  var props = vm.$options.props;
  var methods = vm.$options.methods;
  var i = keys.length;
  while (i--) {
    var key = keys[i];
    if (true) {
      if (methods && hasOwn(methods, key)) {
        warn(
          ("Method \"" + key + "\" has already been defined as a data property."),
          vm
        );
      }
    }
    if (props && hasOwn(props, key)) {
       true && warn(
        "The data property \"" + key + "\" is already declared as a prop. " +
        "Use prop default value instead.",
        vm
      );
    } else if (!isReserved(key)) {
      proxy(vm, "_data", key);
    }
  }
  // observe data
  observe(data, true /* asRootData */);
}

function getData (data, vm) {
  // #7573 disable dep collection when invoking data getters
  pushTarget();
  try {
    return data.call(vm, vm)
  } catch (e) {
    handleError(e, vm, "data()");
    return {}
  } finally {
    popTarget();
  }
}

var computedWatcherOptions = { lazy: true };

function initComputed (vm, computed) {
  // $flow-disable-line
  var watchers = vm._computedWatchers = Object.create(null);
  // computed properties are just getters during SSR
  var isSSR = isServerRendering();

  for (var key in computed) {
    var userDef = computed[key];
    var getter = typeof userDef === 'function' ? userDef : userDef.get;
    if ( true && getter == null) {
      warn(
        ("Getter is missing for computed property \"" + key + "\"."),
        vm
      );
    }

    if (!isSSR) {
      // create internal watcher for the computed property.
      watchers[key] = new Watcher(
        vm,
        getter || noop,
        noop,
        computedWatcherOptions
      );
    }

    // component-defined computed properties are already defined on the
    // component prototype. We only need to define computed properties defined
    // at instantiation here.
    if (!(key in vm)) {
      defineComputed(vm, key, userDef);
    } else if (true) {
      if (key in vm.$data) {
        warn(("The computed property \"" + key + "\" is already defined in data."), vm);
      } else if (vm.$options.props && key in vm.$options.props) {
        warn(("The computed property \"" + key + "\" is already defined as a prop."), vm);
      }
    }
  }
}

function defineComputed (
  target,
  key,
  userDef
) {
  var shouldCache = !isServerRendering();
  if (typeof userDef === 'function') {
    sharedPropertyDefinition.get = shouldCache
      ? createComputedGetter(key)
      : createGetterInvoker(userDef);
    sharedPropertyDefinition.set = noop;
  } else {
    sharedPropertyDefinition.get = userDef.get
      ? shouldCache && userDef.cache !== false
        ? createComputedGetter(key)
        : createGetterInvoker(userDef.get)
      : noop;
    sharedPropertyDefinition.set = userDef.set || noop;
  }
  if ( true &&
      sharedPropertyDefinition.set === noop) {
    sharedPropertyDefinition.set = function () {
      warn(
        ("Computed property \"" + key + "\" was assigned to but it has no setter."),
        this
      );
    };
  }
  Object.defineProperty(target, key, sharedPropertyDefinition);
}

function createComputedGetter (key) {
  return function computedGetter () {
    var watcher = this._computedWatchers && this._computedWatchers[key];
    if (watcher) {
      if (watcher.dirty) {
        watcher.evaluate();
      }
      if (Dep.SharedObject.target) {// fixed by xxxxxx
        watcher.depend();
      }
      return watcher.value
    }
  }
}

function createGetterInvoker(fn) {
  return function computedGetter () {
    return fn.call(this, this)
  }
}

function initMethods (vm, methods) {
  var props = vm.$options.props;
  for (var key in methods) {
    if (true) {
      if (typeof methods[key] !== 'function') {
        warn(
          "Method \"" + key + "\" has type \"" + (typeof methods[key]) + "\" in the component definition. " +
          "Did you reference the function correctly?",
          vm
        );
      }
      if (props && hasOwn(props, key)) {
        warn(
          ("Method \"" + key + "\" has already been defined as a prop."),
          vm
        );
      }
      if ((key in vm) && isReserved(key)) {
        warn(
          "Method \"" + key + "\" conflicts with an existing Vue instance method. " +
          "Avoid defining component methods that start with _ or $."
        );
      }
    }
    vm[key] = typeof methods[key] !== 'function' ? noop : bind(methods[key], vm);
  }
}

function initWatch (vm, watch) {
  for (var key in watch) {
    var handler = watch[key];
    if (Array.isArray(handler)) {
      for (var i = 0; i < handler.length; i++) {
        createWatcher(vm, key, handler[i]);
      }
    } else {
      createWatcher(vm, key, handler);
    }
  }
}

function createWatcher (
  vm,
  expOrFn,
  handler,
  options
) {
  if (isPlainObject(handler)) {
    options = handler;
    handler = handler.handler;
  }
  if (typeof handler === 'string') {
    handler = vm[handler];
  }
  return vm.$watch(expOrFn, handler, options)
}

function stateMixin (Vue) {
  // flow somehow has problems with directly declared definition object
  // when using Object.defineProperty, so we have to procedurally build up
  // the object here.
  var dataDef = {};
  dataDef.get = function () { return this._data };
  var propsDef = {};
  propsDef.get = function () { return this._props };
  if (true) {
    dataDef.set = function () {
      warn(
        'Avoid replacing instance root $data. ' +
        'Use nested data properties instead.',
        this
      );
    };
    propsDef.set = function () {
      warn("$props is readonly.", this);
    };
  }
  Object.defineProperty(Vue.prototype, '$data', dataDef);
  Object.defineProperty(Vue.prototype, '$props', propsDef);

  Vue.prototype.$set = set;
  Vue.prototype.$delete = del;

  Vue.prototype.$watch = function (
    expOrFn,
    cb,
    options
  ) {
    var vm = this;
    if (isPlainObject(cb)) {
      return createWatcher(vm, expOrFn, cb, options)
    }
    options = options || {};
    options.user = true;
    var watcher = new Watcher(vm, expOrFn, cb, options);
    if (options.immediate) {
      try {
        cb.call(vm, watcher.value);
      } catch (error) {
        handleError(error, vm, ("callback for immediate watcher \"" + (watcher.expression) + "\""));
      }
    }
    return function unwatchFn () {
      watcher.teardown();
    }
  };
}

/*  */

var uid$3 = 0;

function initMixin (Vue) {
  Vue.prototype._init = function (options) {
    var vm = this;
    // a uid
    vm._uid = uid$3++;

    var startTag, endTag;
    /* istanbul ignore if */
    if ( true && config.performance && mark) {
      startTag = "vue-perf-start:" + (vm._uid);
      endTag = "vue-perf-end:" + (vm._uid);
      mark(startTag);
    }

    // a flag to avoid this being observed
    vm._isVue = true;
    // merge options
    if (options && options._isComponent) {
      // optimize internal component instantiation
      // since dynamic options merging is pretty slow, and none of the
      // internal component options needs special treatment.
      initInternalComponent(vm, options);
    } else {
      vm.$options = mergeOptions(
        resolveConstructorOptions(vm.constructor),
        options || {},
        vm
      );
    }
    /* istanbul ignore else */
    if (true) {
      initProxy(vm);
    } else {}
    // expose real self
    vm._self = vm;
    initLifecycle(vm);
    initEvents(vm);
    initRender(vm);
    callHook(vm, 'beforeCreate');
    !vm._$fallback && initInjections(vm); // resolve injections before data/props  
    initState(vm);
    !vm._$fallback && initProvide(vm); // resolve provide after data/props
    !vm._$fallback && callHook(vm, 'created');      

    /* istanbul ignore if */
    if ( true && config.performance && mark) {
      vm._name = formatComponentName(vm, false);
      mark(endTag);
      measure(("vue " + (vm._name) + " init"), startTag, endTag);
    }

    if (vm.$options.el) {
      vm.$mount(vm.$options.el);
    }
  };
}

function initInternalComponent (vm, options) {
  var opts = vm.$options = Object.create(vm.constructor.options);
  // doing this because it's faster than dynamic enumeration.
  var parentVnode = options._parentVnode;
  opts.parent = options.parent;
  opts._parentVnode = parentVnode;

  var vnodeComponentOptions = parentVnode.componentOptions;
  opts.propsData = vnodeComponentOptions.propsData;
  opts._parentListeners = vnodeComponentOptions.listeners;
  opts._renderChildren = vnodeComponentOptions.children;
  opts._componentTag = vnodeComponentOptions.tag;

  if (options.render) {
    opts.render = options.render;
    opts.staticRenderFns = options.staticRenderFns;
  }
}

function resolveConstructorOptions (Ctor) {
  var options = Ctor.options;
  if (Ctor.super) {
    var superOptions = resolveConstructorOptions(Ctor.super);
    var cachedSuperOptions = Ctor.superOptions;
    if (superOptions !== cachedSuperOptions) {
      // super option changed,
      // need to resolve new options.
      Ctor.superOptions = superOptions;
      // check if there are any late-modified/attached options (#4976)
      var modifiedOptions = resolveModifiedOptions(Ctor);
      // update base extend options
      if (modifiedOptions) {
        extend(Ctor.extendOptions, modifiedOptions);
      }
      options = Ctor.options = mergeOptions(superOptions, Ctor.extendOptions);
      if (options.name) {
        options.components[options.name] = Ctor;
      }
    }
  }
  return options
}

function resolveModifiedOptions (Ctor) {
  var modified;
  var latest = Ctor.options;
  var sealed = Ctor.sealedOptions;
  for (var key in latest) {
    if (latest[key] !== sealed[key]) {
      if (!modified) { modified = {}; }
      modified[key] = latest[key];
    }
  }
  return modified
}

function Vue (options) {
  if ( true &&
    !(this instanceof Vue)
  ) {
    warn('Vue is a constructor and should be called with the `new` keyword');
  }
  this._init(options);
}

initMixin(Vue);
stateMixin(Vue);
eventsMixin(Vue);
lifecycleMixin(Vue);
renderMixin(Vue);

/*  */

function initUse (Vue) {
  Vue.use = function (plugin) {
    var installedPlugins = (this._installedPlugins || (this._installedPlugins = []));
    if (installedPlugins.indexOf(plugin) > -1) {
      return this
    }

    // additional parameters
    var args = toArray(arguments, 1);
    args.unshift(this);
    if (typeof plugin.install === 'function') {
      plugin.install.apply(plugin, args);
    } else if (typeof plugin === 'function') {
      plugin.apply(null, args);
    }
    installedPlugins.push(plugin);
    return this
  };
}

/*  */

function initMixin$1 (Vue) {
  Vue.mixin = function (mixin) {
    this.options = mergeOptions(this.options, mixin);
    return this
  };
}

/*  */

function initExtend (Vue) {
  /**
   * Each instance constructor, including Vue, has a unique
   * cid. This enables us to create wrapped "child
   * constructors" for prototypal inheritance and cache them.
   */
  Vue.cid = 0;
  var cid = 1;

  /**
   * Class inheritance
   */
  Vue.extend = function (extendOptions) {
    extendOptions = extendOptions || {};
    var Super = this;
    var SuperId = Super.cid;
    var cachedCtors = extendOptions._Ctor || (extendOptions._Ctor = {});
    if (cachedCtors[SuperId]) {
      return cachedCtors[SuperId]
    }

    var name = extendOptions.name || Super.options.name;
    if ( true && name) {
      validateComponentName(name);
    }

    var Sub = function VueComponent (options) {
      this._init(options);
    };
    Sub.prototype = Object.create(Super.prototype);
    Sub.prototype.constructor = Sub;
    Sub.cid = cid++;
    Sub.options = mergeOptions(
      Super.options,
      extendOptions
    );
    Sub['super'] = Super;

    // For props and computed properties, we define the proxy getters on
    // the Vue instances at extension time, on the extended prototype. This
    // avoids Object.defineProperty calls for each instance created.
    if (Sub.options.props) {
      initProps$1(Sub);
    }
    if (Sub.options.computed) {
      initComputed$1(Sub);
    }

    // allow further extension/mixin/plugin usage
    Sub.extend = Super.extend;
    Sub.mixin = Super.mixin;
    Sub.use = Super.use;

    // create asset registers, so extended classes
    // can have their private assets too.
    ASSET_TYPES.forEach(function (type) {
      Sub[type] = Super[type];
    });
    // enable recursive self-lookup
    if (name) {
      Sub.options.components[name] = Sub;
    }

    // keep a reference to the super options at extension time.
    // later at instantiation we can check if Super's options have
    // been updated.
    Sub.superOptions = Super.options;
    Sub.extendOptions = extendOptions;
    Sub.sealedOptions = extend({}, Sub.options);

    // cache constructor
    cachedCtors[SuperId] = Sub;
    return Sub
  };
}

function initProps$1 (Comp) {
  var props = Comp.options.props;
  for (var key in props) {
    proxy(Comp.prototype, "_props", key);
  }
}

function initComputed$1 (Comp) {
  var computed = Comp.options.computed;
  for (var key in computed) {
    defineComputed(Comp.prototype, key, computed[key]);
  }
}

/*  */

function initAssetRegisters (Vue) {
  /**
   * Create asset registration methods.
   */
  ASSET_TYPES.forEach(function (type) {
    Vue[type] = function (
      id,
      definition
    ) {
      if (!definition) {
        return this.options[type + 's'][id]
      } else {
        /* istanbul ignore if */
        if ( true && type === 'component') {
          validateComponentName(id);
        }
        if (type === 'component' && isPlainObject(definition)) {
          definition.name = definition.name || id;
          definition = this.options._base.extend(definition);
        }
        if (type === 'directive' && typeof definition === 'function') {
          definition = { bind: definition, update: definition };
        }
        this.options[type + 's'][id] = definition;
        return definition
      }
    };
  });
}

/*  */



function getComponentName (opts) {
  return opts && (opts.Ctor.options.name || opts.tag)
}

function matches (pattern, name) {
  if (Array.isArray(pattern)) {
    return pattern.indexOf(name) > -1
  } else if (typeof pattern === 'string') {
    return pattern.split(',').indexOf(name) > -1
  } else if (isRegExp(pattern)) {
    return pattern.test(name)
  }
  /* istanbul ignore next */
  return false
}

function pruneCache (keepAliveInstance, filter) {
  var cache = keepAliveInstance.cache;
  var keys = keepAliveInstance.keys;
  var _vnode = keepAliveInstance._vnode;
  for (var key in cache) {
    var cachedNode = cache[key];
    if (cachedNode) {
      var name = getComponentName(cachedNode.componentOptions);
      if (name && !filter(name)) {
        pruneCacheEntry(cache, key, keys, _vnode);
      }
    }
  }
}

function pruneCacheEntry (
  cache,
  key,
  keys,
  current
) {
  var cached$$1 = cache[key];
  if (cached$$1 && (!current || cached$$1.tag !== current.tag)) {
    cached$$1.componentInstance.$destroy();
  }
  cache[key] = null;
  remove(keys, key);
}

var patternTypes = [String, RegExp, Array];

var KeepAlive = {
  name: 'keep-alive',
  abstract: true,

  props: {
    include: patternTypes,
    exclude: patternTypes,
    max: [String, Number]
  },

  created: function created () {
    this.cache = Object.create(null);
    this.keys = [];
  },

  destroyed: function destroyed () {
    for (var key in this.cache) {
      pruneCacheEntry(this.cache, key, this.keys);
    }
  },

  mounted: function mounted () {
    var this$1 = this;

    this.$watch('include', function (val) {
      pruneCache(this$1, function (name) { return matches(val, name); });
    });
    this.$watch('exclude', function (val) {
      pruneCache(this$1, function (name) { return !matches(val, name); });
    });
  },

  render: function render () {
    var slot = this.$slots.default;
    var vnode = getFirstComponentChild(slot);
    var componentOptions = vnode && vnode.componentOptions;
    if (componentOptions) {
      // check pattern
      var name = getComponentName(componentOptions);
      var ref = this;
      var include = ref.include;
      var exclude = ref.exclude;
      if (
        // not included
        (include && (!name || !matches(include, name))) ||
        // excluded
        (exclude && name && matches(exclude, name))
      ) {
        return vnode
      }

      var ref$1 = this;
      var cache = ref$1.cache;
      var keys = ref$1.keys;
      var key = vnode.key == null
        // same constructor may get registered as different local components
        // so cid alone is not enough (#3269)
        ? componentOptions.Ctor.cid + (componentOptions.tag ? ("::" + (componentOptions.tag)) : '')
        : vnode.key;
      if (cache[key]) {
        vnode.componentInstance = cache[key].componentInstance;
        // make current key freshest
        remove(keys, key);
        keys.push(key);
      } else {
        cache[key] = vnode;
        keys.push(key);
        // prune oldest entry
        if (this.max && keys.length > parseInt(this.max)) {
          pruneCacheEntry(cache, keys[0], keys, this._vnode);
        }
      }

      vnode.data.keepAlive = true;
    }
    return vnode || (slot && slot[0])
  }
};

var builtInComponents = {
  KeepAlive: KeepAlive
};

/*  */

function initGlobalAPI (Vue) {
  // config
  var configDef = {};
  configDef.get = function () { return config; };
  if (true) {
    configDef.set = function () {
      warn(
        'Do not replace the Vue.config object, set individual fields instead.'
      );
    };
  }
  Object.defineProperty(Vue, 'config', configDef);

  // exposed util methods.
  // NOTE: these are not considered part of the public API - avoid relying on
  // them unless you are aware of the risk.
  Vue.util = {
    warn: warn,
    extend: extend,
    mergeOptions: mergeOptions,
    defineReactive: defineReactive$$1
  };

  Vue.set = set;
  Vue.delete = del;
  Vue.nextTick = nextTick;

  // 2.6 explicit observable API
  Vue.observable = function (obj) {
    observe(obj);
    return obj
  };

  Vue.options = Object.create(null);
  ASSET_TYPES.forEach(function (type) {
    Vue.options[type + 's'] = Object.create(null);
  });

  // this is used to identify the "base" constructor to extend all plain-object
  // components with in Weex's multi-instance scenarios.
  Vue.options._base = Vue;

  extend(Vue.options.components, builtInComponents);

  initUse(Vue);
  initMixin$1(Vue);
  initExtend(Vue);
  initAssetRegisters(Vue);
}

initGlobalAPI(Vue);

Object.defineProperty(Vue.prototype, '$isServer', {
  get: isServerRendering
});

Object.defineProperty(Vue.prototype, '$ssrContext', {
  get: function get () {
    /* istanbul ignore next */
    return this.$vnode && this.$vnode.ssrContext
  }
});

// expose FunctionalRenderContext for ssr runtime helper installation
Object.defineProperty(Vue, 'FunctionalRenderContext', {
  value: FunctionalRenderContext
});

Vue.version = '2.6.11';

/**
 * https://raw.githubusercontent.com/Tencent/westore/master/packages/westore/utils/diff.js
 */
var ARRAYTYPE = '[object Array]';
var OBJECTTYPE = '[object Object]';
// const FUNCTIONTYPE = '[object Function]'

function diff(current, pre) {
    var result = {};
    syncKeys(current, pre);
    _diff(current, pre, '', result);
    return result
}

function syncKeys(current, pre) {
    if (current === pre) { return }
    var rootCurrentType = type(current);
    var rootPreType = type(pre);
    if (rootCurrentType == OBJECTTYPE && rootPreType == OBJECTTYPE) {
        if(Object.keys(current).length >= Object.keys(pre).length){
            for (var key in pre) {
                var currentValue = current[key];
                if (currentValue === undefined) {
                    current[key] = null;
                } else {
                    syncKeys(currentValue, pre[key]);
                }
            }
        }
    } else if (rootCurrentType == ARRAYTYPE && rootPreType == ARRAYTYPE) {
        if (current.length >= pre.length) {
            pre.forEach(function (item, index) {
                syncKeys(current[index], item);
            });
        }
    }
}

function _diff(current, pre, path, result) {
    if (current === pre) { return }
    var rootCurrentType = type(current);
    var rootPreType = type(pre);
    if (rootCurrentType == OBJECTTYPE) {
        if (rootPreType != OBJECTTYPE || Object.keys(current).length < Object.keys(pre).length) {
            setResult(result, path, current);
        } else {
            var loop = function ( key ) {
                var currentValue = current[key];
                var preValue = pre[key];
                var currentType = type(currentValue);
                var preType = type(preValue);
                if (currentType != ARRAYTYPE && currentType != OBJECTTYPE) {
                    // NOTE 此处将 != 修改为 !==。涉及地方太多恐怕测试不到，如果出现数据对比问题，将其修改回来。
                    if (currentValue !== pre[key]) {
                        setResult(result, (path == '' ? '' : path + ".") + key, currentValue);
                    }
                } else if (currentType == ARRAYTYPE) {
                    if (preType != ARRAYTYPE) {
                        setResult(result, (path == '' ? '' : path + ".") + key, currentValue);
                    } else {
                        if (currentValue.length < preValue.length) {
                            setResult(result, (path == '' ? '' : path + ".") + key, currentValue);
                        } else {
                            currentValue.forEach(function (item, index) {
                                _diff(item, preValue[index], (path == '' ? '' : path + ".") + key + '[' + index + ']', result);
                            });
                        }
                    }
                } else if (currentType == OBJECTTYPE) {
                    if (preType != OBJECTTYPE || Object.keys(currentValue).length < Object.keys(preValue).length) {
                        setResult(result, (path == '' ? '' : path + ".") + key, currentValue);
                    } else {
                        for (var subKey in currentValue) {
                            _diff(currentValue[subKey], preValue[subKey], (path == '' ? '' : path + ".") + key + '.' + subKey, result);
                        }
                    }
                }
            };

            for (var key in current) loop( key );
        }
    } else if (rootCurrentType == ARRAYTYPE) {
        if (rootPreType != ARRAYTYPE) {
            setResult(result, path, current);
        } else {
            if (current.length < pre.length) {
                setResult(result, path, current);
            } else {
                current.forEach(function (item, index) {
                    _diff(item, pre[index], path + '[' + index + ']', result);
                });
            }
        }
    } else {
        setResult(result, path, current);
    }
}

function setResult(result, k, v) {
    // if (type(v) != FUNCTIONTYPE) {
        result[k] = v;
    // }
}

function type(obj) {
    return Object.prototype.toString.call(obj)
}

/*  */

function flushCallbacks$1(vm) {
    if (vm.__next_tick_callbacks && vm.__next_tick_callbacks.length) {
        if (Object({"VUE_APP_NAME":"","VUE_APP_PLATFORM":"mp-weixin","NODE_ENV":"development","BASE_URL":"/"}).VUE_APP_DEBUG) {
            var mpInstance = vm.$scope;
            console.log('[' + (+new Date) + '][' + (mpInstance.is || mpInstance.route) + '][' + vm._uid +
                ']:flushCallbacks[' + vm.__next_tick_callbacks.length + ']');
        }
        var copies = vm.__next_tick_callbacks.slice(0);
        vm.__next_tick_callbacks.length = 0;
        for (var i = 0; i < copies.length; i++) {
            copies[i]();
        }
    }
}

function hasRenderWatcher(vm) {
    return queue.find(function (watcher) { return vm._watcher === watcher; })
}

function nextTick$1(vm, cb) {
    //1.nextTick 之前 已 setData 且 setData 还未回调完成
    //2.nextTick 之前存在 render watcher
    if (!vm.__next_tick_pending && !hasRenderWatcher(vm)) {
        if(Object({"VUE_APP_NAME":"","VUE_APP_PLATFORM":"mp-weixin","NODE_ENV":"development","BASE_URL":"/"}).VUE_APP_DEBUG){
            var mpInstance = vm.$scope;
            console.log('[' + (+new Date) + '][' + (mpInstance.is || mpInstance.route) + '][' + vm._uid +
                ']:nextVueTick');
        }
        return nextTick(cb, vm)
    }else{
        if(Object({"VUE_APP_NAME":"","VUE_APP_PLATFORM":"mp-weixin","NODE_ENV":"development","BASE_URL":"/"}).VUE_APP_DEBUG){
            var mpInstance$1 = vm.$scope;
            console.log('[' + (+new Date) + '][' + (mpInstance$1.is || mpInstance$1.route) + '][' + vm._uid +
                ']:nextMPTick');
        }
    }
    var _resolve;
    if (!vm.__next_tick_callbacks) {
        vm.__next_tick_callbacks = [];
    }
    vm.__next_tick_callbacks.push(function () {
        if (cb) {
            try {
                cb.call(vm);
            } catch (e) {
                handleError(e, vm, 'nextTick');
            }
        } else if (_resolve) {
            _resolve(vm);
        }
    });
    // $flow-disable-line
    if (!cb && typeof Promise !== 'undefined') {
        return new Promise(function (resolve) {
            _resolve = resolve;
        })
    }
}

/*  */

function cloneWithData(vm) {
  // 确保当前 vm 所有数据被同步
  var ret = Object.create(null);
  var dataKeys = [].concat(
    Object.keys(vm._data || {}),
    Object.keys(vm._computedWatchers || {}));

  dataKeys.reduce(function(ret, key) {
    ret[key] = vm[key];
    return ret
  }, ret);

  // vue-composition-api
  var compositionApiState = vm.__composition_api_state__ || vm.__secret_vfa_state__;
  var rawBindings = compositionApiState && compositionApiState.rawBindings;
  if (rawBindings) {
    Object.keys(rawBindings).forEach(function (key) {
      ret[key] = vm[key];
    });
  }

  //TODO 需要把无用数据处理掉，比如 list=>l0 则 list 需要移除，否则多传输一份数据
  Object.assign(ret, vm.$mp.data || {});
  if (
    Array.isArray(vm.$options.behaviors) &&
    vm.$options.behaviors.indexOf('uni://form-field') !== -1
  ) { //form-field
    ret['name'] = vm.name;
    ret['value'] = vm.value;
  }

  return JSON.parse(JSON.stringify(ret))
}

var patch = function(oldVnode, vnode) {
  var this$1 = this;

  if (vnode === null) { //destroy
    return
  }
  if (this.mpType === 'page' || this.mpType === 'component') {
    var mpInstance = this.$scope;
    var data = Object.create(null);
    try {
      data = cloneWithData(this);
    } catch (err) {
      console.error(err);
    }
    data.__webviewId__ = mpInstance.data.__webviewId__;
    var mpData = Object.create(null);
    Object.keys(data).forEach(function (key) { //仅同步 data 中有的数据
      mpData[key] = mpInstance.data[key];
    });
    var diffData = this.$shouldDiffData === false ? data : diff(data, mpData);
    if (Object.keys(diffData).length) {
      if (Object({"VUE_APP_NAME":"","VUE_APP_PLATFORM":"mp-weixin","NODE_ENV":"development","BASE_URL":"/"}).VUE_APP_DEBUG) {
        console.log('[' + (+new Date) + '][' + (mpInstance.is || mpInstance.route) + '][' + this._uid +
          ']差量更新',
          JSON.stringify(diffData));
      }
      this.__next_tick_pending = true;
      mpInstance.setData(diffData, function () {
        this$1.__next_tick_pending = false;
        flushCallbacks$1(this$1);
      });
    } else {
      flushCallbacks$1(this);
    }
  }
};

/*  */

function createEmptyRender() {

}

function mountComponent$1(
  vm,
  el,
  hydrating
) {
  if (!vm.mpType) {//main.js 中的 new Vue
    return vm
  }
  if (vm.mpType === 'app') {
    vm.$options.render = createEmptyRender;
  }
  if (!vm.$options.render) {
    vm.$options.render = createEmptyRender;
    if (true) {
      /* istanbul ignore if */
      if ((vm.$options.template && vm.$options.template.charAt(0) !== '#') ||
        vm.$options.el || el) {
        warn(
          'You are using the runtime-only build of Vue where the template ' +
          'compiler is not available. Either pre-compile the templates into ' +
          'render functions, or use the compiler-included build.',
          vm
        );
      } else {
        warn(
          'Failed to mount component: template or render function not defined.',
          vm
        );
      }
    }
  }
  
  !vm._$fallback && callHook(vm, 'beforeMount');

  var updateComponent = function () {
    vm._update(vm._render(), hydrating);
  };

  // we set this to vm._watcher inside the watcher's constructor
  // since the watcher's initial patch may call $forceUpdate (e.g. inside child
  // component's mounted hook), which relies on vm._watcher being already defined
  new Watcher(vm, updateComponent, noop, {
    before: function before() {
      if (vm._isMounted && !vm._isDestroyed) {
        callHook(vm, 'beforeUpdate');
      }
    }
  }, true /* isRenderWatcher */);
  hydrating = false;
  return vm
}

/*  */

function renderClass (
  staticClass,
  dynamicClass
) {
  if (isDef(staticClass) || isDef(dynamicClass)) {
    return concat(staticClass, stringifyClass(dynamicClass))
  }
  /* istanbul ignore next */
  return ''
}

function concat (a, b) {
  return a ? b ? (a + ' ' + b) : a : (b || '')
}

function stringifyClass (value) {
  if (Array.isArray(value)) {
    return stringifyArray(value)
  }
  if (isObject(value)) {
    return stringifyObject(value)
  }
  if (typeof value === 'string') {
    return value
  }
  /* istanbul ignore next */
  return ''
}

function stringifyArray (value) {
  var res = '';
  var stringified;
  for (var i = 0, l = value.length; i < l; i++) {
    if (isDef(stringified = stringifyClass(value[i])) && stringified !== '') {
      if (res) { res += ' '; }
      res += stringified;
    }
  }
  return res
}

function stringifyObject (value) {
  var res = '';
  for (var key in value) {
    if (value[key]) {
      if (res) { res += ' '; }
      res += key;
    }
  }
  return res
}

/*  */

var parseStyleText = cached(function (cssText) {
  var res = {};
  var listDelimiter = /;(?![^(]*\))/g;
  var propertyDelimiter = /:(.+)/;
  cssText.split(listDelimiter).forEach(function (item) {
    if (item) {
      var tmp = item.split(propertyDelimiter);
      tmp.length > 1 && (res[tmp[0].trim()] = tmp[1].trim());
    }
  });
  return res
});

// normalize possible array / string values into Object
function normalizeStyleBinding (bindingStyle) {
  if (Array.isArray(bindingStyle)) {
    return toObject(bindingStyle)
  }
  if (typeof bindingStyle === 'string') {
    return parseStyleText(bindingStyle)
  }
  return bindingStyle
}

/*  */

var MP_METHODS = ['createSelectorQuery', 'createIntersectionObserver', 'selectAllComponents', 'selectComponent'];

function getTarget(obj, path) {
  var parts = path.split('.');
  var key = parts[0];
  if (key.indexOf('__$n') === 0) { //number index
    key = parseInt(key.replace('__$n', ''));
  }
  if (parts.length === 1) {
    return obj[key]
  }
  return getTarget(obj[key], parts.slice(1).join('.'))
}

function internalMixin(Vue) {

  Vue.config.errorHandler = function(err, vm, info) {
    Vue.util.warn(("Error in " + info + ": \"" + (err.toString()) + "\""), vm);
    console.error(err);
    /* eslint-disable no-undef */
    var app = typeof getApp === 'function' && getApp();
    if (app && app.onError) {
      app.onError(err);
    }
  };

  var oldEmit = Vue.prototype.$emit;

  Vue.prototype.$emit = function(event) {
    if (this.$scope && event) {
      this.$scope['triggerEvent'](event, {
        __args__: toArray(arguments, 1)
      });
    }
    return oldEmit.apply(this, arguments)
  };

  Vue.prototype.$nextTick = function(fn) {
    return nextTick$1(this, fn)
  };

  MP_METHODS.forEach(function (method) {
    Vue.prototype[method] = function(args) {
      if (this.$scope && this.$scope[method]) {
        return this.$scope[method](args)
      }
      // mp-alipay
      if (typeof my === 'undefined') {
        return
      }
      if (method === 'createSelectorQuery') {
        /* eslint-disable no-undef */
        return my.createSelectorQuery(args)
      } else if (method === 'createIntersectionObserver') {
        /* eslint-disable no-undef */
        return my.createIntersectionObserver(args)
      }
      // TODO mp-alipay 暂不支持 selectAllComponents,selectComponent
    };
  });

  Vue.prototype.__init_provide = initProvide;

  Vue.prototype.__init_injections = initInjections;

  Vue.prototype.__call_hook = function(hook, args) {
    var vm = this;
    // #7573 disable dep collection when invoking lifecycle hooks
    pushTarget();
    var handlers = vm.$options[hook];
    var info = hook + " hook";
    var ret;
    if (handlers) {
      for (var i = 0, j = handlers.length; i < j; i++) {
        ret = invokeWithErrorHandling(handlers[i], vm, args ? [args] : null, vm, info);
      }
    }
    if (vm._hasHookEvent) {
      vm.$emit('hook:' + hook, args);
    }
    popTarget();
    return ret
  };

  Vue.prototype.__set_model = function(target, key, value, modifiers) {
    if (Array.isArray(modifiers)) {
      if (modifiers.indexOf('trim') !== -1) {
        value = value.trim();
      }
      if (modifiers.indexOf('number') !== -1) {
        value = this._n(value);
      }
    }
    if (!target) {
      target = this;
    }
    target[key] = value;
  };

  Vue.prototype.__set_sync = function(target, key, value) {
    if (!target) {
      target = this;
    }
    target[key] = value;
  };

  Vue.prototype.__get_orig = function(item) {
    if (isPlainObject(item)) {
      return item['$orig'] || item
    }
    return item
  };

  Vue.prototype.__get_value = function(dataPath, target) {
    return getTarget(target || this, dataPath)
  };


  Vue.prototype.__get_class = function(dynamicClass, staticClass) {
    return renderClass(staticClass, dynamicClass)
  };

  Vue.prototype.__get_style = function(dynamicStyle, staticStyle) {
    if (!dynamicStyle && !staticStyle) {
      return ''
    }
    var dynamicStyleObj = normalizeStyleBinding(dynamicStyle);
    var styleObj = staticStyle ? extend(staticStyle, dynamicStyleObj) : dynamicStyleObj;
    return Object.keys(styleObj).map(function (name) { return ((hyphenate(name)) + ":" + (styleObj[name])); }).join(';')
  };

  Vue.prototype.__map = function(val, iteratee) {
    //TODO 暂不考虑 string
    var ret, i, l, keys, key;
    if (Array.isArray(val)) {
      ret = new Array(val.length);
      for (i = 0, l = val.length; i < l; i++) {
        ret[i] = iteratee(val[i], i);
      }
      return ret
    } else if (isObject(val)) {
      keys = Object.keys(val);
      ret = Object.create(null);
      for (i = 0, l = keys.length; i < l; i++) {
        key = keys[i];
        ret[key] = iteratee(val[key], key, i);
      }
      return ret
    } else if (typeof val === 'number') {
      ret = new Array(val);
      for (i = 0, l = val; i < l; i++) {
        // 第一个参数暂时仍和小程序一致
        ret[i] = iteratee(i, i);
      }
      return ret
    }
    return []
  };

}

/*  */

var LIFECYCLE_HOOKS$1 = [
    //App
    'onLaunch',
    'onShow',
    'onHide',
    'onUniNViewMessage',
    'onPageNotFound',
    'onThemeChange',
    'onError',
    'onUnhandledRejection',
    //Page
    'onInit',
    'onLoad',
    // 'onShow',
    'onReady',
    // 'onHide',
    'onUnload',
    'onPullDownRefresh',
    'onReachBottom',
    'onTabItemTap',
    'onAddToFavorites',
    'onShareTimeline',
    'onShareAppMessage',
    'onResize',
    'onPageScroll',
    'onNavigationBarButtonTap',
    'onBackPress',
    'onNavigationBarSearchInputChanged',
    'onNavigationBarSearchInputConfirmed',
    'onNavigationBarSearchInputClicked',
    //Component
    // 'onReady', // 兼容旧版本，应该移除该事件
    'onPageShow',
    'onPageHide',
    'onPageResize'
];
function lifecycleMixin$1(Vue) {

    //fixed vue-class-component
    var oldExtend = Vue.extend;
    Vue.extend = function(extendOptions) {
        extendOptions = extendOptions || {};

        var methods = extendOptions.methods;
        if (methods) {
            Object.keys(methods).forEach(function (methodName) {
                if (LIFECYCLE_HOOKS$1.indexOf(methodName)!==-1) {
                    extendOptions[methodName] = methods[methodName];
                    delete methods[methodName];
                }
            });
        }

        return oldExtend.call(this, extendOptions)
    };

    var strategies = Vue.config.optionMergeStrategies;
    var mergeHook = strategies.created;
    LIFECYCLE_HOOKS$1.forEach(function (hook) {
        strategies[hook] = mergeHook;
    });

    Vue.prototype.__lifecycle_hooks__ = LIFECYCLE_HOOKS$1;
}

/*  */

// install platform patch function
Vue.prototype.__patch__ = patch;

// public mount method
Vue.prototype.$mount = function(
    el ,
    hydrating 
) {
    return mountComponent$1(this, el, hydrating)
};

lifecycleMixin$1(Vue);
internalMixin(Vue);

/*  */

/* harmony default export */ __webpack_exports__["default"] = (Vue);

/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./../../../../../webpack/buildin/global.js */ 2)))

/***/ }),

/***/ 300:
/*!***************************************************!*\
  !*** ./src/components/u-parse/libs/htmlparser.js ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

/**
 *
 * htmlParser改造自: https://github.com/blowsie/Pure-JavaScript-HTML5-Parser
 *
 * author: Di (微信小程序开发工程师)
 * organization: WeAppDev(微信小程序开发论坛)(http://weappdev.com)
 *               垂直微信小程序开发交流社区
 *
 * github地址: https://github.com/icindy/wxParse
 *
 * for: 微信小程序富文本解析
 * detail : http://weappdev.com/t/wxparse-alpha0-1-html-markdown/184
 */
// Regular Expressions for parsing tags and attributes
var startTag = /^<([-A-Za-z0-9_]+)((?:\s+[a-zA-Z0-9_:][-a-zA-Z0-9_:.]*(?:\s*=\s*(?:(?:"[^"]*")|(?:'[^']*')|[^>\s]+))?)*)\s*(\/?)>/;
var endTag = /^<\/([-A-Za-z0-9_]+)[^>]*>/;
var attr = /([a-zA-Z0-9_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:(?:"((?:\\.|[^"])*)")|(?:'((?:\\.|[^'])*)')|([^>\s]+)))?/g;

function makeMap(str) {
  var obj = {};
  var items = str.split(',');

  for (var i = 0; i < items.length; i += 1) {
    obj[items[i]] = true;
  }

  return obj;
} // Empty Elements - HTML 5


var empty = makeMap('area,base,basefont,br,col,frame,hr,img,input,link,meta,param,embed,command,keygen,source,track,wbr'); // Block Elements - HTML 5

var block = makeMap('address,code,article,applet,aside,audio,blockquote,button,canvas,center,dd,del,dir,div,dl,dt,fieldset,figcaption,figure,footer,form,frameset,h1,h2,h3,h4,h5,h6,header,hgroup,hr,iframe,ins,isindex,li,map,menu,noframes,noscript,object,ol,output,p,pre,section,script,table,tbody,td,tfoot,th,thead,tr,ul,video'); // Inline Elements - HTML 5

var inline = makeMap('a,abbr,acronym,applet,b,basefont,bdo,big,br,button,cite,del,dfn,em,font,i,iframe,img,input,ins,kbd,label,map,object,q,s,samp,script,select,small,span,strike,strong,sub,sup,textarea,tt,u,var'); // Elements that you can, intentionally, leave open
// (and which close themselves)

var closeSelf = makeMap('colgroup,dd,dt,li,options,p,td,tfoot,th,thead,tr'); // Attributes that have their values filled in disabled="disabled"

var fillAttrs = makeMap('checked,compact,declare,defer,disabled,ismap,multiple,nohref,noresize,noshade,nowrap,readonly,selected');

function HTMLParser(html, handler) {
  var index;
  var chars;
  var match;
  var last = html;
  var stack = [];

  stack.last = function () {
    return stack[stack.length - 1];
  };

  function parseEndTag(tag, tagName) {
    // If no tag name is provided, clean shop
    var pos;

    if (!tagName) {
      pos = 0;
    } else {
      // Find the closest opened tag of the same type
      tagName = tagName.toLowerCase();

      for (pos = stack.length - 1; pos >= 0; pos -= 1) {
        if (stack[pos] === tagName) break;
      }
    }

    if (pos >= 0) {
      // Close all the open elements, up the stack
      for (var i = stack.length - 1; i >= pos; i -= 1) {
        if (handler.end) handler.end(stack[i]);
      } // Remove the open elements from the stack


      stack.length = pos;
    }
  }

  function parseStartTag(tag, tagName, rest, unary) {
    tagName = tagName.toLowerCase();

    if (block[tagName]) {
      while (stack.last() && inline[stack.last()]) {
        parseEndTag('', stack.last());
      }
    }

    if (closeSelf[tagName] && stack.last() === tagName) {
      parseEndTag('', tagName);
    }

    unary = empty[tagName] || !!unary;
    if (!unary) stack.push(tagName);

    if (handler.start) {
      var attrs = [];
      rest.replace(attr, function genAttr(matches, name) {
        var value = arguments[2] || arguments[3] || arguments[4] || (fillAttrs[name] ? name : '');
        attrs.push({
          name: name,
          value: value,
          escaped: value.replace(/(^|[^\\])"/g, '$1\\"') // "

        });
      });

      if (handler.start) {
        handler.start(tagName, attrs, unary);
      }
    }
  }

  while (html) {
    chars = true;

    if (html.indexOf('</') === 0) {
      match = html.match(endTag);

      if (match) {
        html = html.substring(match[0].length);
        match[0].replace(endTag, parseEndTag);
        chars = false;
      } // start tag

    } else if (html.indexOf('<') === 0) {
      match = html.match(startTag);

      if (match) {
        html = html.substring(match[0].length);
        match[0].replace(startTag, parseStartTag);
        chars = false;
      }
    }

    if (chars) {
      index = html.indexOf('<');
      var text = '';

      while (index === 0) {
        text += '<';
        html = html.substring(1);
        index = html.indexOf('<');
      }

      text += index < 0 ? html : html.substring(0, index);
      html = index < 0 ? '' : html.substring(index);
      if (handler.chars) handler.chars(text);
    }

    if (html === last) throw new Error("Parse Error: ".concat(html));
    last = html;
  } // Clean up any remaining tags


  parseEndTag();
}

var _default = HTMLParser;
exports.default = _default;

/***/ }),

/***/ 31:
/*!******************************!*\
  !*** ./src/util/pagebase.js ***!
  \******************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ShanghuPageBase = exports.HuiyuanPageBase = void 0;

var HuiyuanPageBase = function HuiyuanPageBase(options) {
  var defaultOptions = {
    accountKey: "login.accountInfo",
    loginUrl: "/pages/e/login"
  };
  defaultOptions = Object.assign(defaultOptions, options);

  this.login = function (data) {
    var key = defaultOptions.accountKey;
    uni.setStorageSync(key, data);
    return this;
  };

  this.logout = function () {
    var key = defaultOptions.accountKey;
    uni.removeStorageSync(key);
    return this;
  };

  this.hasLogin = function () {
    var obj = this.getAccountInfo();

    for (var key in obj) {
      return true;
    }

    return false;
  };

  this.getAccountInfo = function () {
    var key = defaultOptions.accountKey;
    return uni.getStorageSync(key) || {};
  };

  this.checkLogin = function () {
    if (!this.hasLogin()) {
      uni.navigateTo({
        url: defaultOptions.loginUrl
      });
      return;
    }

    var page = defaultOptions.page;

    if (page != null) {
      page.accountInfo = this.getAccountInfo();
    }
  };
};

exports.HuiyuanPageBase = HuiyuanPageBase;

var ShanghuPageBase = function ShanghuPageBase(options) {
  var defaultOptions = {
    accountKey: "login.shanghuInfo",
    loginUrl: "/pages/e/shlogin"
  };
  defaultOptions = Object.assign(defaultOptions, options);

  this.login = function (data) {
    var key = defaultOptions.accountKey;
    uni.setStorageSync(key, data);
    return this;
  };

  this.logout = function () {
    var key = defaultOptions.accountKey;
    uni.removeStorageSync(key);
    return this;
  };

  this.hasLogin = function () {
    var obj = this.getAccountInfo();

    for (var key in obj) {
      return true;
    }

    return false;
  };

  this.getAccountInfo = function () {
    var key = defaultOptions.accountKey;
    return uni.getStorageSync(key) || {};
  };

  this.checkLogin = function () {
    if (!this.hasLogin()) {
      uni.navigateTo({
        url: defaultOptions.loginUrl
      });
      return;
    }

    var page = defaultOptions.page;

    if (page != null) {
      page.accountInfo = this.getAccountInfo();
    }
  };
};

exports.ShanghuPageBase = ShanghuPageBase;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 334:
/*!************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/uni-cloud/dist/index.js ***!
  \************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(global, uni) {

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

var _regenerator = _interopRequireDefault(__webpack_require__(/*! ./node_modules/@babel/runtime/regenerator */ 19));

var _uniI18n = __webpack_require__(/*! @dcloudio/uni-i18n */ 4);

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) { symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); } keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(Object(source), true).forEach(function (key) { _defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }

function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }

function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }

function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e26) { throw _e26; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e27) { didErr = true; err = _e27; }, f: function f() { try { if (!normalCompletion && it.return != null) it.return(); } finally { if (didErr) throw err; } } }; }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _wrapNativeSuper(Class) { var _cache = typeof Map === "function" ? new Map() : undefined; _wrapNativeSuper = function _wrapNativeSuper(Class) { if (Class === null || !_isNativeFunction(Class)) return Class; if (typeof Class !== "function") { throw new TypeError("Super expression must either be null or a function"); } if (typeof _cache !== "undefined") { if (_cache.has(Class)) return _cache.get(Class); _cache.set(Class, Wrapper); } function Wrapper() { return _construct(Class, arguments, _getPrototypeOf(this).constructor); } Wrapper.prototype = Object.create(Class.prototype, { constructor: { value: Wrapper, enumerable: false, writable: true, configurable: true } }); return _setPrototypeOf(Wrapper, Class); }; return _wrapNativeSuper(Class); }

function _construct(Parent, args, Class) { if (_isNativeReflectConstruct()) { _construct = Reflect.construct; } else { _construct = function _construct(Parent, args, Class) { var a = [null]; a.push.apply(a, args); var Constructor = Function.bind.apply(Parent, a); var instance = new Constructor(); if (Class) _setPrototypeOf(instance, Class.prototype); return instance; }; } return _construct.apply(null, arguments); }

function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }

function _isNativeFunction(fn) { return Function.toString.call(fn).indexOf("[native code]") !== -1; }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

"undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self && self;

function t(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}

function n(e, t, n) {
  return e(n = {
    path: t,
    exports: {},
    require: function require(e, t) {
      return function () {
        throw new Error("Dynamic requires are not currently supported by @rollup/plugin-commonjs");
      }(null == t && n.path);
    }
  }, n.exports), n.exports;
}

var s = n(function (e, t) {
  var n;
  e.exports = (n = n || function (e, t) {
    var n = Object.create || function () {
      function e() {}

      return function (t) {
        var n;
        return e.prototype = t, n = new e(), e.prototype = null, n;
      };
    }(),
        s = {},
        r = s.lib = {},
        o = r.Base = {
      extend: function extend(e) {
        var t = n(this);
        return e && t.mixIn(e), t.hasOwnProperty("init") && this.init !== t.init || (t.init = function () {
          t.$super.init.apply(this, arguments);
        }), t.init.prototype = t, t.$super = this, t;
      },
      create: function create() {
        var e = this.extend();
        return e.init.apply(e, arguments), e;
      },
      init: function init() {},
      mixIn: function mixIn(e) {
        for (var t in e) {
          e.hasOwnProperty(t) && (this[t] = e[t]);
        }

        e.hasOwnProperty("toString") && (this.toString = e.toString);
      },
      clone: function clone() {
        return this.init.prototype.extend(this);
      }
    },
        i = r.WordArray = o.extend({
      init: function init(e, n) {
        e = this.words = e || [], this.sigBytes = n != t ? n : 4 * e.length;
      },
      toString: function toString(e) {
        return (e || c).stringify(this);
      },
      concat: function concat(e) {
        var t = this.words,
            n = e.words,
            s = this.sigBytes,
            r = e.sigBytes;
        if (this.clamp(), s % 4) for (var o = 0; o < r; o++) {
          var i = n[o >>> 2] >>> 24 - o % 4 * 8 & 255;
          t[s + o >>> 2] |= i << 24 - (s + o) % 4 * 8;
        } else for (o = 0; o < r; o += 4) {
          t[s + o >>> 2] = n[o >>> 2];
        }
        return this.sigBytes += r, this;
      },
      clamp: function clamp() {
        var t = this.words,
            n = this.sigBytes;
        t[n >>> 2] &= 4294967295 << 32 - n % 4 * 8, t.length = e.ceil(n / 4);
      },
      clone: function clone() {
        var e = o.clone.call(this);
        return e.words = this.words.slice(0), e;
      },
      random: function random(t) {
        for (var n, s = [], r = function r(t) {
          t = t;
          var n = 987654321,
              s = 4294967295;
          return function () {
            var r = ((n = 36969 * (65535 & n) + (n >> 16) & s) << 16) + (t = 18e3 * (65535 & t) + (t >> 16) & s) & s;
            return r /= 4294967296, (r += .5) * (e.random() > .5 ? 1 : -1);
          };
        }, o = 0; o < t; o += 4) {
          var a = r(4294967296 * (n || e.random()));
          n = 987654071 * a(), s.push(4294967296 * a() | 0);
        }

        return new i.init(s, t);
      }
    }),
        a = s.enc = {},
        c = a.Hex = {
      stringify: function stringify(e) {
        for (var t = e.words, n = e.sigBytes, s = [], r = 0; r < n; r++) {
          var o = t[r >>> 2] >>> 24 - r % 4 * 8 & 255;
          s.push((o >>> 4).toString(16)), s.push((15 & o).toString(16));
        }

        return s.join("");
      },
      parse: function parse(e) {
        for (var t = e.length, n = [], s = 0; s < t; s += 2) {
          n[s >>> 3] |= parseInt(e.substr(s, 2), 16) << 24 - s % 8 * 4;
        }

        return new i.init(n, t / 2);
      }
    },
        u = a.Latin1 = {
      stringify: function stringify(e) {
        for (var t = e.words, n = e.sigBytes, s = [], r = 0; r < n; r++) {
          var o = t[r >>> 2] >>> 24 - r % 4 * 8 & 255;
          s.push(String.fromCharCode(o));
        }

        return s.join("");
      },
      parse: function parse(e) {
        for (var t = e.length, n = [], s = 0; s < t; s++) {
          n[s >>> 2] |= (255 & e.charCodeAt(s)) << 24 - s % 4 * 8;
        }

        return new i.init(n, t);
      }
    },
        h = a.Utf8 = {
      stringify: function stringify(e) {
        try {
          return decodeURIComponent(escape(u.stringify(e)));
        } catch (e) {
          throw new Error("Malformed UTF-8 data");
        }
      },
      parse: function parse(e) {
        return u.parse(unescape(encodeURIComponent(e)));
      }
    },
        l = r.BufferedBlockAlgorithm = o.extend({
      reset: function reset() {
        this._data = new i.init(), this._nDataBytes = 0;
      },
      _append: function _append(e) {
        "string" == typeof e && (e = h.parse(e)), this._data.concat(e), this._nDataBytes += e.sigBytes;
      },
      _process: function _process(t) {
        var n = this._data,
            s = n.words,
            r = n.sigBytes,
            o = this.blockSize,
            a = r / (4 * o),
            c = (a = t ? e.ceil(a) : e.max((0 | a) - this._minBufferSize, 0)) * o,
            u = e.min(4 * c, r);

        if (c) {
          for (var h = 0; h < c; h += o) {
            this._doProcessBlock(s, h);
          }

          var l = s.splice(0, c);
          n.sigBytes -= u;
        }

        return new i.init(l, u);
      },
      clone: function clone() {
        var e = o.clone.call(this);
        return e._data = this._data.clone(), e;
      },
      _minBufferSize: 0
    }),
        d = (r.Hasher = l.extend({
      cfg: o.extend(),
      init: function init(e) {
        this.cfg = this.cfg.extend(e), this.reset();
      },
      reset: function reset() {
        l.reset.call(this), this._doReset();
      },
      update: function update(e) {
        return this._append(e), this._process(), this;
      },
      finalize: function finalize(e) {
        return e && this._append(e), this._doFinalize();
      },
      blockSize: 16,
      _createHelper: function _createHelper(e) {
        return function (t, n) {
          return new e.init(n).finalize(t);
        };
      },
      _createHmacHelper: function _createHmacHelper(e) {
        return function (t, n) {
          return new d.HMAC.init(e, n).finalize(t);
        };
      }
    }), s.algo = {});

    return s;
  }(Math), n);
}),
    r = (n(function (e, t) {
  var n;
  e.exports = (n = s, function (e) {
    var t = n,
        s = t.lib,
        r = s.WordArray,
        o = s.Hasher,
        i = t.algo,
        a = [];
    !function () {
      for (var t = 0; t < 64; t++) {
        a[t] = 4294967296 * e.abs(e.sin(t + 1)) | 0;
      }
    }();
    var c = i.MD5 = o.extend({
      _doReset: function _doReset() {
        this._hash = new r.init([1732584193, 4023233417, 2562383102, 271733878]);
      },
      _doProcessBlock: function _doProcessBlock(e, t) {
        for (var n = 0; n < 16; n++) {
          var s = t + n,
              r = e[s];
          e[s] = 16711935 & (r << 8 | r >>> 24) | 4278255360 & (r << 24 | r >>> 8);
        }

        var o = this._hash.words,
            i = e[t + 0],
            c = e[t + 1],
            f = e[t + 2],
            p = e[t + 3],
            g = e[t + 4],
            m = e[t + 5],
            y = e[t + 6],
            _ = e[t + 7],
            w = e[t + 8],
            k = e[t + 9],
            S = e[t + 10],
            v = e[t + 11],
            T = e[t + 12],
            P = e[t + 13],
            A = e[t + 14],
            I = e[t + 15],
            E = o[0],
            b = o[1],
            O = o[2],
            U = o[3];
        E = u(E, b, O, U, i, 7, a[0]), U = u(U, E, b, O, c, 12, a[1]), O = u(O, U, E, b, f, 17, a[2]), b = u(b, O, U, E, p, 22, a[3]), E = u(E, b, O, U, g, 7, a[4]), U = u(U, E, b, O, m, 12, a[5]), O = u(O, U, E, b, y, 17, a[6]), b = u(b, O, U, E, _, 22, a[7]), E = u(E, b, O, U, w, 7, a[8]), U = u(U, E, b, O, k, 12, a[9]), O = u(O, U, E, b, S, 17, a[10]), b = u(b, O, U, E, v, 22, a[11]), E = u(E, b, O, U, T, 7, a[12]), U = u(U, E, b, O, P, 12, a[13]), O = u(O, U, E, b, A, 17, a[14]), E = h(E, b = u(b, O, U, E, I, 22, a[15]), O, U, c, 5, a[16]), U = h(U, E, b, O, y, 9, a[17]), O = h(O, U, E, b, v, 14, a[18]), b = h(b, O, U, E, i, 20, a[19]), E = h(E, b, O, U, m, 5, a[20]), U = h(U, E, b, O, S, 9, a[21]), O = h(O, U, E, b, I, 14, a[22]), b = h(b, O, U, E, g, 20, a[23]), E = h(E, b, O, U, k, 5, a[24]), U = h(U, E, b, O, A, 9, a[25]), O = h(O, U, E, b, p, 14, a[26]), b = h(b, O, U, E, w, 20, a[27]), E = h(E, b, O, U, P, 5, a[28]), U = h(U, E, b, O, f, 9, a[29]), O = h(O, U, E, b, _, 14, a[30]), E = l(E, b = h(b, O, U, E, T, 20, a[31]), O, U, m, 4, a[32]), U = l(U, E, b, O, w, 11, a[33]), O = l(O, U, E, b, v, 16, a[34]), b = l(b, O, U, E, A, 23, a[35]), E = l(E, b, O, U, c, 4, a[36]), U = l(U, E, b, O, g, 11, a[37]), O = l(O, U, E, b, _, 16, a[38]), b = l(b, O, U, E, S, 23, a[39]), E = l(E, b, O, U, P, 4, a[40]), U = l(U, E, b, O, i, 11, a[41]), O = l(O, U, E, b, p, 16, a[42]), b = l(b, O, U, E, y, 23, a[43]), E = l(E, b, O, U, k, 4, a[44]), U = l(U, E, b, O, T, 11, a[45]), O = l(O, U, E, b, I, 16, a[46]), E = d(E, b = l(b, O, U, E, f, 23, a[47]), O, U, i, 6, a[48]), U = d(U, E, b, O, _, 10, a[49]), O = d(O, U, E, b, A, 15, a[50]), b = d(b, O, U, E, m, 21, a[51]), E = d(E, b, O, U, T, 6, a[52]), U = d(U, E, b, O, p, 10, a[53]), O = d(O, U, E, b, S, 15, a[54]), b = d(b, O, U, E, c, 21, a[55]), E = d(E, b, O, U, w, 6, a[56]), U = d(U, E, b, O, I, 10, a[57]), O = d(O, U, E, b, y, 15, a[58]), b = d(b, O, U, E, P, 21, a[59]), E = d(E, b, O, U, g, 6, a[60]), U = d(U, E, b, O, v, 10, a[61]), O = d(O, U, E, b, f, 15, a[62]), b = d(b, O, U, E, k, 21, a[63]), o[0] = o[0] + E | 0, o[1] = o[1] + b | 0, o[2] = o[2] + O | 0, o[3] = o[3] + U | 0;
      },
      _doFinalize: function _doFinalize() {
        var t = this._data,
            n = t.words,
            s = 8 * this._nDataBytes,
            r = 8 * t.sigBytes;
        n[r >>> 5] |= 128 << 24 - r % 32;
        var o = e.floor(s / 4294967296),
            i = s;
        n[15 + (r + 64 >>> 9 << 4)] = 16711935 & (o << 8 | o >>> 24) | 4278255360 & (o << 24 | o >>> 8), n[14 + (r + 64 >>> 9 << 4)] = 16711935 & (i << 8 | i >>> 24) | 4278255360 & (i << 24 | i >>> 8), t.sigBytes = 4 * (n.length + 1), this._process();

        for (var a = this._hash, c = a.words, u = 0; u < 4; u++) {
          var h = c[u];
          c[u] = 16711935 & (h << 8 | h >>> 24) | 4278255360 & (h << 24 | h >>> 8);
        }

        return a;
      },
      clone: function clone() {
        var e = o.clone.call(this);
        return e._hash = this._hash.clone(), e;
      }
    });

    function u(e, t, n, s, r, o, i) {
      var a = e + (t & n | ~t & s) + r + i;
      return (a << o | a >>> 32 - o) + t;
    }

    function h(e, t, n, s, r, o, i) {
      var a = e + (t & s | n & ~s) + r + i;
      return (a << o | a >>> 32 - o) + t;
    }

    function l(e, t, n, s, r, o, i) {
      var a = e + (t ^ n ^ s) + r + i;
      return (a << o | a >>> 32 - o) + t;
    }

    function d(e, t, n, s, r, o, i) {
      var a = e + (n ^ (t | ~s)) + r + i;
      return (a << o | a >>> 32 - o) + t;
    }

    t.MD5 = o._createHelper(c), t.HmacMD5 = o._createHmacHelper(c);
  }(Math), n.MD5);
}), n(function (e, t) {
  var n, r, o;
  e.exports = (r = (n = s).lib.Base, o = n.enc.Utf8, void (n.algo.HMAC = r.extend({
    init: function init(e, t) {
      e = this._hasher = new e.init(), "string" == typeof t && (t = o.parse(t));
      var n = e.blockSize,
          s = 4 * n;
      t.sigBytes > s && (t = e.finalize(t)), t.clamp();

      for (var r = this._oKey = t.clone(), i = this._iKey = t.clone(), a = r.words, c = i.words, u = 0; u < n; u++) {
        a[u] ^= 1549556828, c[u] ^= 909522486;
      }

      r.sigBytes = i.sigBytes = s, this.reset();
    },
    reset: function reset() {
      var e = this._hasher;
      e.reset(), e.update(this._iKey);
    },
    update: function update(e) {
      return this._hasher.update(e), this;
    },
    finalize: function finalize(e) {
      var t = this._hasher,
          n = t.finalize(e);
      return t.reset(), t.finalize(this._oKey.clone().concat(n));
    }
  })));
}), n(function (e, t) {
  e.exports = s.HmacMD5;
}));

function o(e) {
  return Object.prototype.toString.call(e).slice(8, -1).toLowerCase();
}

function i(e) {
  return "object" === o(e);
}

var a = /*#__PURE__*/function (_Error) {
  _inherits(a, _Error);

  var _super = _createSuper(a);

  function a(e, t) {
    var _this;

    _classCallCheck(this, a);

    _this = _super.call(this, e), _this.code = t;
    return _this;
  }

  return a;
}( /*#__PURE__*/_wrapNativeSuper(Error));

function c(e) {
  return e && "string" == typeof e ? JSON.parse(e) : e;
}

var u = "development" === "development",
    h = "mp-weixin",
    l = c(undefined),
    d = c([]),
    f = true;
var p = "";

try {
  {
    var _e2 = __webpack_require__(/*! uni-stat-config */ 335).default || __webpack_require__(/*! uni-stat-config */ 335);

    p = _e2.appid;
  }
} catch (e) {}

var g = {};

function m(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var n, s;
  return n = g, s = e, Object.prototype.hasOwnProperty.call(n, s) || (g[e] = t), g[e];
}

"app-plus" === h && (g = uni._globalUniCloudObj ? uni._globalUniCloudObj : uni._globalUniCloudObj = {});

var y = ["invoke", "success", "fail", "complete"],
    _ = m("_globalUniCloudInterceptor");

function w(e, t) {
  _[e] || (_[e] = {}), i(t) && Object.keys(t).forEach(function (n) {
    y.indexOf(n) > -1 && function (e, t, n) {
      var s = _[e][t];
      s || (s = _[e][t] = []), -1 === s.indexOf(n) && "function" == typeof n && s.push(n);
    }(e, n, t[n]);
  });
}

function k(e, t) {
  _[e] || (_[e] = {}), i(t) ? Object.keys(t).forEach(function (n) {
    y.indexOf(n) > -1 && function (e, t, n) {
      var s = _[e][t];
      if (!s) return;
      var r = s.indexOf(n);
      r > -1 && s.splice(r, 1);
    }(e, n, t[n]);
  }) : delete _[e];
}

function S(e, t) {
  return e && 0 !== e.length ? e.reduce(function (e, n) {
    return e.then(function () {
      return n(t);
    });
  }, Promise.resolve()) : Promise.resolve();
}

function v(e, t) {
  return _[e] && _[e][t] || [];
}

function T(e, t) {
  return t ? function (n) {
    var _this2 = this;

    var s = "callFunction" === t && "DCloud-clientDB" === (n && n.name);
    var r;
    r = this.isReady ? Promise.resolve() : this.initUniCloud, n = n || {};
    var o = r.then(function () {
      return s ? Promise.resolve() : S(v(t, "invoke"), n);
    }).then(function () {
      return e.call(_this2, n);
    }).then(function (e) {
      return s ? Promise.resolve(e) : S(v(t, "success"), e).then(function () {
        return S(v(t, "complete"), e);
      }).then(function () {
        return Promise.resolve(e);
      });
    }, function (e) {
      return s ? Promise.reject(e) : S(v(t, "fail"), e).then(function () {
        return S(v(t, "complete"), e);
      }).then(function () {
        return Promise.reject(e);
      });
    });
    if (!(n.success || n.fail || n.complete)) return o;
    o.then(function (e) {
      n.success && n.success(e), n.complete && n.complete(e);
    }).catch(function (e) {
      n.fail && n.fail(e), n.complete && n.complete(e);
    });
  } : function (t) {
    if (!((t = t || {}).success || t.fail || t.complete)) return e.call(this, t);
    e.call(this, t).then(function (e) {
      t.success && t.success(e), t.complete && t.complete(e);
    }, function (e) {
      t.fail && t.fail(e), t.complete && t.complete(e);
    });
  };
}

var P = /*#__PURE__*/function (_Error2) {
  _inherits(P, _Error2);

  var _super2 = _createSuper(P);

  function P(e) {
    var _this3;

    _classCallCheck(this, P);

    _this3 = _super2.call(this, e.message), _this3.errMsg = e.message || "", Object.defineProperties(_assertThisInitialized(_this3), {
      code: {
        get: function get() {
          return e.code;
        }
      },
      requestId: {
        get: function get() {
          return e.requestId;
        }
      },
      message: {
        get: function get() {
          return this.errMsg;
        },
        set: function set(e) {
          this.errMsg = e;
        }
      }
    });
    return _this3;
  }

  return P;
}( /*#__PURE__*/_wrapNativeSuper(Error));

var _e3 = (0, _uniI18n.initVueI18n)({
  "zh-Hans": {
    "uniCloud.init.paramRequired": "缺少参数：{param}",
    "uniCloud.uploadFile.fileError": "filePath应为File对象"
  },
  "zh-Hant": {
    "uniCloud.init.paramRequired": "缺少参数：{param}",
    "uniCloud.uploadFile.fileError": "filePath应为File对象"
  },
  en: {
    "uniCloud.init.paramRequired": "{param} required",
    "uniCloud.uploadFile.fileError": "filePath should be instance of File"
  },
  fr: {
    "uniCloud.init.paramRequired": "{param} required",
    "uniCloud.uploadFile.fileError": "filePath should be instance of File"
  },
  es: {
    "uniCloud.init.paramRequired": "{param} required",
    "uniCloud.uploadFile.fileError": "filePath should be instance of File"
  }
}, "zh-Hans"),
    A = _e3.t,
    I = _e3.setLocale,
    E = _e3.getLocale;

function b() {
  var _uni$getSystemInfoSyn = uni.getSystemInfoSync(),
      e = _uni$getSystemInfoSyn.deviceId,
      t = _uni$getSystemInfoSyn.platform;

  return {
    PLATFORM: h,
    OS: t,
    APPID: p,
    LOCALE: E(),
    DEVICEID: e,
    CLIENT_SDK_VERSION: "1.0.13"
  };
}

var O = {
  sign: function sign(e, t) {
    var n = "";
    return Object.keys(e).sort().forEach(function (t) {
      e[t] && (n = n + "&" + t + "=" + e[t]);
    }), n = n.slice(1), r(n, t).toString();
  },
  wrappedRequest: function wrappedRequest(e, t) {
    return new Promise(function (n, s) {
      t(Object.assign(e, {
        complete: function complete(e) {
          e || (e = {}), u && "h5" === h && e.errMsg && 0 === e.errMsg.indexOf("request:fail") && console.warn("发布H5，需要在uniCloud后台操作，绑定安全域名，否则会因为跨域问题而无法访问。教程参考：https://uniapp.dcloud.io/uniCloud/quickstart?id=useinh5");
          var t = e.data && e.data.header && e.data.header["x-serverless-request-id"] || e.header && e.header["request-id"];
          if (!e.statusCode || e.statusCode >= 400) return s(new P({
            code: "SYS_ERR",
            message: e.errMsg || "request:fail",
            requestId: t
          }));
          var r = e.data;
          if (r.error) return s(new P({
            code: r.error.code,
            message: r.error.message,
            requestId: t
          }));
          r.result = r.data, r.requestId = t, delete r.data, n(r);
        }
      }));
    });
  }
};
var U = {
  request: function request(e) {
    return uni.request(e);
  },
  uploadFile: function uploadFile(e) {
    return uni.uploadFile(e);
  },
  setStorageSync: function setStorageSync(e, t) {
    return uni.setStorageSync(e, t);
  },
  getStorageSync: function getStorageSync(e) {
    return uni.getStorageSync(e);
  },
  removeStorageSync: function removeStorageSync(e) {
    return uni.removeStorageSync(e);
  },
  clearStorageSync: function clearStorageSync() {
    return uni.clearStorageSync();
  }
};

var C = /*#__PURE__*/function () {
  function C(e) {
    _classCallCheck(this, C);

    ["spaceId", "clientSecret"].forEach(function (t) {
      if (!Object.prototype.hasOwnProperty.call(e, t)) throw new Error(A("uniCloud.init.paramRequired", {
        param: t
      }));
    }), this.config = Object.assign({}, {
      endpoint: "https://api.bspapp.com"
    }, e), this.config.provider = "aliyun", this.config.requestUrl = this.config.endpoint + "/client", this.config.envType = this.config.envType || "public", this.config.accessTokenKey = "access_token_" + this.config.spaceId, this.adapter = U, this._getAccessTokenPromise = null, this._getAccessTokenPromiseStatus = null;
  }

  _createClass(C, [{
    key: "hasAccessToken",
    get: function get() {
      return !!this.accessToken;
    }
  }, {
    key: "setAccessToken",
    value: function setAccessToken(e) {
      this.accessToken = e;
    }
  }, {
    key: "requestWrapped",
    value: function requestWrapped(e) {
      return O.wrappedRequest(e, this.adapter.request);
    }
  }, {
    key: "requestAuth",
    value: function requestAuth(e) {
      return this.requestWrapped(e);
    }
  }, {
    key: "request",
    value: function request(e, t) {
      var _this4 = this;

      return Promise.resolve().then(function () {
        return _this4.hasAccessToken ? t ? _this4.requestWrapped(e) : _this4.requestWrapped(e).catch(function (t) {
          return new Promise(function (e, n) {
            !t || "GATEWAY_INVALID_TOKEN" !== t.code && "InvalidParameter.InvalidToken" !== t.code ? n(t) : e();
          }).then(function () {
            return _this4.getAccessToken();
          }).then(function () {
            var t = _this4.rebuildRequest(e);

            return _this4.request(t, !0);
          });
        }) : _this4.getAccessToken().then(function () {
          var t = _this4.rebuildRequest(e);

          return _this4.request(t, !0);
        });
      });
    }
  }, {
    key: "rebuildRequest",
    value: function rebuildRequest(e) {
      var t = Object.assign({}, e);
      return t.data.token = this.accessToken, t.header["x-basement-token"] = this.accessToken, t.header["x-serverless-sign"] = O.sign(t.data, this.config.clientSecret), t;
    }
  }, {
    key: "setupRequest",
    value: function setupRequest(e, t) {
      var n = Object.assign({}, e, {
        spaceId: this.config.spaceId,
        timestamp: Date.now()
      }),
          s = {
        "Content-Type": "application/json"
      };
      return "auth" !== t && (n.token = this.accessToken, s["x-basement-token"] = this.accessToken), s["x-serverless-sign"] = O.sign(n, this.config.clientSecret), {
        url: this.config.requestUrl,
        method: "POST",
        data: n,
        dataType: "json",
        header: s
      };
    }
  }, {
    key: "getAccessToken",
    value: function getAccessToken() {
      var _this5 = this;

      if ("pending" === this._getAccessTokenPromiseStatus) return this._getAccessTokenPromise;
      this._getAccessTokenPromiseStatus = "pending";
      return this._getAccessTokenPromise = this.requestAuth(this.setupRequest({
        method: "serverless.auth.user.anonymousAuthorize",
        params: "{}"
      }, "auth")).then(function (e) {
        return new Promise(function (t, n) {
          e.result && e.result.accessToken ? (_this5.setAccessToken(e.result.accessToken), _this5._getAccessTokenPromiseStatus = "fulfilled", t(_this5.accessToken)) : (_this5._getAccessTokenPromiseStatus = "rejected", n(new P({
            code: "AUTH_FAILED",
            message: "获取accessToken失败"
          })));
        });
      }, function (e) {
        return _this5._getAccessTokenPromiseStatus = "rejected", Promise.reject(e);
      }), this._getAccessTokenPromise;
    }
  }, {
    key: "authorize",
    value: function authorize() {
      this.getAccessToken();
    }
  }, {
    key: "callFunction",
    value: function callFunction(e) {
      var t = {
        method: "serverless.function.runtime.invoke",
        params: JSON.stringify({
          functionTarget: e.name,
          functionArgs: e.data || {}
        })
      };
      return this.request(this.setupRequest(t));
    }
  }, {
    key: "getOSSUploadOptionsFromPath",
    value: function getOSSUploadOptionsFromPath(e) {
      var t = {
        method: "serverless.file.resource.generateProximalSign",
        params: JSON.stringify(e)
      };
      return this.request(this.setupRequest(t));
    }
  }, {
    key: "uploadFileToOSS",
    value: function uploadFileToOSS(_ref) {
      var _this6 = this;

      var e = _ref.url,
          t = _ref.formData,
          n = _ref.name,
          s = _ref.filePath,
          r = _ref.fileType,
          o = _ref.onUploadProgress;
      return new Promise(function (i, a) {
        var c = _this6.adapter.uploadFile({
          url: e,
          formData: t,
          name: n,
          filePath: s,
          fileType: r,
          header: {
            "X-OSS-server-side-encrpytion": "AES256"
          },
          success: function success(e) {
            e && e.statusCode < 400 ? i(e) : a(new P({
              code: "UPLOAD_FAILED",
              message: "文件上传失败"
            }));
          },
          fail: function fail(e) {
            a(new P({
              code: e.code || "UPLOAD_FAILED",
              message: e.message || e.errMsg || "文件上传失败"
            }));
          }
        });

        "function" == typeof o && c && "function" == typeof c.onProgressUpdate && c.onProgressUpdate(function (e) {
          o({
            loaded: e.totalBytesSent,
            total: e.totalBytesExpectedToSend
          });
        });
      });
    }
  }, {
    key: "reportOSSUpload",
    value: function reportOSSUpload(e) {
      var t = {
        method: "serverless.file.resource.report",
        params: JSON.stringify(e)
      };
      return this.request(this.setupRequest(t));
    }
  }, {
    key: "uploadFile",
    value: function uploadFile(_ref2) {
      var _this7 = this;

      var e = _ref2.filePath,
          t = _ref2.cloudPath,
          _ref2$fileType = _ref2.fileType,
          n = _ref2$fileType === void 0 ? "image" : _ref2$fileType,
          s = _ref2.onUploadProgress,
          r = _ref2.config;
      if ("string" !== o(t)) throw new P({
        code: "INVALID_PARAM",
        message: "cloudPath必须为字符串类型"
      });
      if (!(t = t.trim())) throw new P({
        code: "CLOUDPATH_REQUIRED",
        message: "cloudPath不可为空"
      });
      if (/:\/\//.test(t)) throw new P({
        code: "INVALID_PARAM",
        message: "cloudPath不合法"
      });
      var i = r && r.envType || this.config.envType;
      var a, c;
      return this.getOSSUploadOptionsFromPath({
        env: i,
        filename: t
      }).then(function (t) {
        var r = t.result;
        a = r.id, c = "https://" + r.cdnDomain + "/" + r.ossPath;
        var o = {
          url: "https://" + r.host,
          formData: {
            "Cache-Control": "max-age=2592000",
            "Content-Disposition": "attachment",
            OSSAccessKeyId: r.accessKeyId,
            Signature: r.signature,
            host: r.host,
            id: a,
            key: r.ossPath,
            policy: r.policy,
            success_action_status: 200
          },
          fileName: "file",
          name: "file",
          filePath: e,
          fileType: n
        };
        return _this7.uploadFileToOSS(Object.assign({}, o, {
          onUploadProgress: s
        }));
      }).then(function () {
        return _this7.reportOSSUpload({
          id: a
        });
      }).then(function (t) {
        return new Promise(function (n, s) {
          t.success ? n({
            success: !0,
            filePath: e,
            fileID: c
          }) : s(new P({
            code: "UPLOAD_FAILED",
            message: "文件上传失败"
          }));
        });
      });
    }
  }, {
    key: "deleteFile",
    value: function deleteFile(_ref3) {
      var e = _ref3.fileList;
      var t = {
        method: "serverless.file.resource.delete",
        params: JSON.stringify({
          id: e[0]
        })
      };
      return this.request(this.setupRequest(t));
    }
  }, {
    key: "getTempFileURL",
    value: function getTempFileURL() {
      var _ref4 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
          e = _ref4.fileList;

      return new Promise(function (t, n) {
        Array.isArray(e) && 0 !== e.length || n(new P({
          code: "INVALID_PARAM",
          message: "fileList的元素必须是非空的字符串"
        })), t({
          fileList: e.map(function (e) {
            return {
              fileID: e,
              tempFileURL: e
            };
          })
        });
      });
    }
  }]);

  return C;
}();

var x = {
  init: function init(e) {
    var t = new C(e),
        n = {
      signInAnonymously: function signInAnonymously() {
        return t.authorize();
      },
      getLoginState: function getLoginState() {
        return Promise.resolve(!1);
      }
    };
    return t.auth = function () {
      return n;
    }, t.customAuth = t.auth, t;
  }
},
    D = "undefined" != typeof location && "http:" === location.protocol ? "http:" : "https:";
var R;
!function (e) {
  e.local = "local", e.none = "none", e.session = "session";
}(R || (R = {}));

var q = function q() {};

var F = function F() {
  var e;

  if (!Promise) {
    e = function e() {}, e.promise = {};

    var _t = function _t() {
      throw new Error('Your Node runtime does support ES6 Promises. Set "global.Promise" to your preferred implementation of promises.');
    };

    return Object.defineProperty(e.promise, "then", {
      get: _t
    }), Object.defineProperty(e.promise, "catch", {
      get: _t
    }), e;
  }

  var t = new Promise(function (t, n) {
    e = function e(_e4, s) {
      return _e4 ? n(_e4) : t(s);
    };
  });
  return e.promise = t, e;
};

function L(e) {
  return void 0 === e;
}

function N(e) {
  return "[object Null]" === Object.prototype.toString.call(e);
}

var M;

function $(e) {
  var t = (n = e, "[object Array]" === Object.prototype.toString.call(n) ? e : [e]);
  var n;

  var _iterator = _createForOfIteratorHelper(t),
      _step;

  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _e5 = _step.value;
      var _t2 = _e5.isMatch,
          _n = _e5.genAdapter,
          _s = _e5.runtime;
      if (_t2()) return {
        adapter: _n(),
        runtime: _s
      };
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
}

!function (e) {
  e.WEB = "web", e.WX_MP = "wx_mp";
}(M || (M = {}));
var j = {
  adapter: null,
  runtime: void 0
},
    K = ["anonymousUuidKey"];

var B = /*#__PURE__*/function (_q) {
  _inherits(B, _q);

  var _super3 = _createSuper(B);

  function B() {
    var _this8;

    _classCallCheck(this, B);

    _this8 = _super3.call(this), j.adapter.root.tcbObject || (j.adapter.root.tcbObject = {});
    return _this8;
  }

  _createClass(B, [{
    key: "setItem",
    value: function setItem(e, t) {
      j.adapter.root.tcbObject[e] = t;
    }
  }, {
    key: "getItem",
    value: function getItem(e) {
      return j.adapter.root.tcbObject[e];
    }
  }, {
    key: "removeItem",
    value: function removeItem(e) {
      delete j.adapter.root.tcbObject[e];
    }
  }, {
    key: "clear",
    value: function clear() {
      delete j.adapter.root.tcbObject;
    }
  }]);

  return B;
}(q);

function H(e, t) {
  switch (e) {
    case "local":
      return t.localStorage || new B();

    case "none":
      return new B();

    default:
      return t.sessionStorage || new B();
  }
}

var W = /*#__PURE__*/function () {
  function W(e) {
    _classCallCheck(this, W);

    if (!this._storage) {
      this._persistence = j.adapter.primaryStorage || e.persistence, this._storage = H(this._persistence, j.adapter);

      var _t3 = "access_token_".concat(e.env),
          _n2 = "access_token_expire_".concat(e.env),
          _s2 = "refresh_token_".concat(e.env),
          _r = "anonymous_uuid_".concat(e.env),
          _o = "login_type_".concat(e.env),
          _i = "user_info_".concat(e.env);

      this.keys = {
        accessTokenKey: _t3,
        accessTokenExpireKey: _n2,
        refreshTokenKey: _s2,
        anonymousUuidKey: _r,
        loginTypeKey: _o,
        userInfoKey: _i
      };
    }
  }

  _createClass(W, [{
    key: "updatePersistence",
    value: function updatePersistence(e) {
      if (e === this._persistence) return;
      var t = "local" === this._persistence;
      this._persistence = e;
      var n = H(e, j.adapter);

      for (var _e6 in this.keys) {
        var _s3 = this.keys[_e6];
        if (t && K.includes(_e6)) continue;

        var _r2 = this._storage.getItem(_s3);

        L(_r2) || N(_r2) || (n.setItem(_s3, _r2), this._storage.removeItem(_s3));
      }

      this._storage = n;
    }
  }, {
    key: "setStore",
    value: function setStore(e, t, n) {
      if (!this._storage) return;
      var s = {
        version: n || "localCachev1",
        content: t
      },
          r = JSON.stringify(s);

      try {
        this._storage.setItem(e, r);
      } catch (e) {
        throw e;
      }
    }
  }, {
    key: "getStore",
    value: function getStore(e, t) {
      try {
        if (!this._storage) return;
      } catch (e) {
        return "";
      }

      t = t || "localCachev1";

      var n = this._storage.getItem(e);

      if (!n) return "";

      if (n.indexOf(t) >= 0) {
        return JSON.parse(n).content;
      }

      return "";
    }
  }, {
    key: "removeStore",
    value: function removeStore(e) {
      this._storage.removeItem(e);
    }
  }]);

  return W;
}();

var z = {},
    V = {};

function J(e) {
  return z[e];
}

var Y = function Y(e, t) {
  _classCallCheck(this, Y);

  this.data = t || null, this.name = e;
};

var X = /*#__PURE__*/function (_Y) {
  _inherits(X, _Y);

  var _super4 = _createSuper(X);

  function X(e, t) {
    var _this9;

    _classCallCheck(this, X);

    _this9 = _super4.call(this, "error", {
      error: e,
      data: t
    }), _this9.error = e;
    return _this9;
  }

  return X;
}(Y);

var G = new ( /*#__PURE__*/function () {
  function _class() {
    _classCallCheck(this, _class);

    this._listeners = {};
  }

  _createClass(_class, [{
    key: "on",
    value: function on(e, t) {
      return function (e, t, n) {
        n[e] = n[e] || [], n[e].push(t);
      }(e, t, this._listeners), this;
    }
  }, {
    key: "off",
    value: function off(e, t) {
      return function (e, t, n) {
        if (n && n[e]) {
          var _s4 = n[e].indexOf(t);

          -1 !== _s4 && n[e].splice(_s4, 1);
        }
      }(e, t, this._listeners), this;
    }
  }, {
    key: "fire",
    value: function fire(e, t) {
      if (e instanceof X) return console.error(e.error), this;
      var n = "string" == typeof e ? new Y(e, t || {}) : e;
      var s = n.name;

      if (this._listens(s)) {
        n.target = this;

        var _e7 = this._listeners[s] ? _toConsumableArray(this._listeners[s]) : [];

        var _iterator2 = _createForOfIteratorHelper(_e7),
            _step2;

        try {
          for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
            var _t4 = _step2.value;

            _t4.call(this, n);
          }
        } catch (err) {
          _iterator2.e(err);
        } finally {
          _iterator2.f();
        }
      }

      return this;
    }
  }, {
    key: "_listens",
    value: function _listens(e) {
      return this._listeners[e] && this._listeners[e].length > 0;
    }
  }]);

  return _class;
}())();

function Q(e, t) {
  G.on(e, t);
}

function Z(e) {
  var t = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  G.fire(e, t);
}

function ee(e, t) {
  G.off(e, t);
}

var te = "loginStateChanged",
    ne = "loginStateExpire",
    se = "loginTypeChanged",
    re = "anonymousConverted",
    oe = "refreshAccessToken";
var ie;
!function (e) {
  e.ANONYMOUS = "ANONYMOUS", e.WECHAT = "WECHAT", e.WECHAT_PUBLIC = "WECHAT-PUBLIC", e.WECHAT_OPEN = "WECHAT-OPEN", e.CUSTOM = "CUSTOM", e.EMAIL = "EMAIL", e.USERNAME = "USERNAME", e.NULL = "NULL";
}(ie || (ie = {}));
var ae = ["auth.getJwt", "auth.logout", "auth.signInWithTicket", "auth.signInAnonymously", "auth.signIn", "auth.fetchAccessTokenWithRefreshToken", "auth.signUpWithEmailAndPassword", "auth.activateEndUserMail", "auth.sendPasswordResetEmail", "auth.resetPasswordWithToken", "auth.isUsernameRegistered"],
    ce = {
  "X-SDK-Version": "1.3.5"
};

function ue(e, t, n) {
  var s = e[t];

  e[t] = function (t) {
    var r = {},
        o = {};
    n.forEach(function (n) {
      var _n$call = n.call(e, t),
          s = _n$call.data,
          i = _n$call.headers;

      Object.assign(r, s), Object.assign(o, i);
    });
    var i = t.data;
    return i && function () {
      var e;
      if (e = i, "[object FormData]" !== Object.prototype.toString.call(e)) t.data = _objectSpread(_objectSpread({}, i), r);else for (var _e8 in r) {
        i.append(_e8, r[_e8]);
      }
    }(), t.headers = _objectSpread(_objectSpread({}, t.headers || {}), o), s.call(e, t);
  };
}

function he() {
  var e = Math.random().toString(16).slice(2);
  return {
    data: {
      seqId: e
    },
    headers: _objectSpread(_objectSpread({}, ce), {}, {
      "x-seqid": e
    })
  };
}

var le = /*#__PURE__*/function () {
  function le() {
    var e = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};

    _classCallCheck(this, le);

    var t;
    this.config = e, this._reqClass = new j.adapter.reqClass({
      timeout: this.config.timeout,
      timeoutMsg: "\u8BF7\u6C42\u5728".concat(this.config.timeout / 1e3, "s\u5185\u672A\u5B8C\u6210\uFF0C\u5DF2\u4E2D\u65AD"),
      restrictedMethods: ["post"]
    }), this._cache = J(this.config.env), this._localCache = (t = this.config.env, V[t]), ue(this._reqClass, "post", [he]), ue(this._reqClass, "upload", [he]), ue(this._reqClass, "download", [he]);
  }

  _createClass(le, [{
    key: "post",
    value: function () {
      var _post = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee(e) {
        return _regenerator.default.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                _context.next = 2;
                return this._reqClass.post(e);

              case 2:
                return _context.abrupt("return", _context.sent);

              case 3:
              case "end":
                return _context.stop();
            }
          }
        }, _callee, this);
      }));

      function post(_x) {
        return _post.apply(this, arguments);
      }

      return post;
    }()
  }, {
    key: "upload",
    value: function () {
      var _upload = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee2(e) {
        return _regenerator.default.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                _context2.next = 2;
                return this._reqClass.upload(e);

              case 2:
                return _context2.abrupt("return", _context2.sent);

              case 3:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2, this);
      }));

      function upload(_x2) {
        return _upload.apply(this, arguments);
      }

      return upload;
    }()
  }, {
    key: "download",
    value: function () {
      var _download = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee3(e) {
        return _regenerator.default.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
                _context3.next = 2;
                return this._reqClass.download(e);

              case 2:
                return _context3.abrupt("return", _context3.sent);

              case 3:
              case "end":
                return _context3.stop();
            }
          }
        }, _callee3, this);
      }));

      function download(_x3) {
        return _download.apply(this, arguments);
      }

      return download;
    }()
  }, {
    key: "refreshAccessToken",
    value: function () {
      var _refreshAccessToken2 = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee4() {
        var e, t;
        return _regenerator.default.wrap(function _callee4$(_context4) {
          while (1) {
            switch (_context4.prev = _context4.next) {
              case 0:
                this._refreshAccessTokenPromise || (this._refreshAccessTokenPromise = this._refreshAccessToken());
                _context4.prev = 1;
                _context4.next = 4;
                return this._refreshAccessTokenPromise;

              case 4:
                e = _context4.sent;
                _context4.next = 10;
                break;

              case 7:
                _context4.prev = 7;
                _context4.t0 = _context4["catch"](1);
                t = _context4.t0;

              case 10:
                if (!(this._refreshAccessTokenPromise = null, this._shouldRefreshAccessTokenHook = null, t)) {
                  _context4.next = 12;
                  break;
                }

                throw t;

              case 12:
                return _context4.abrupt("return", e);

              case 13:
              case "end":
                return _context4.stop();
            }
          }
        }, _callee4, this, [[1, 7]]);
      }));

      function refreshAccessToken() {
        return _refreshAccessToken2.apply(this, arguments);
      }

      return refreshAccessToken;
    }()
  }, {
    key: "_refreshAccessToken",
    value: function () {
      var _refreshAccessToken3 = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee5() {
        var _this$_cache$keys, e, t, n, s, r, o, i, a, _e9, _e10, _t5, _s5;

        return _regenerator.default.wrap(function _callee5$(_context5) {
          while (1) {
            switch (_context5.prev = _context5.next) {
              case 0:
                _this$_cache$keys = this._cache.keys, e = _this$_cache$keys.accessTokenKey, t = _this$_cache$keys.accessTokenExpireKey, n = _this$_cache$keys.refreshTokenKey, s = _this$_cache$keys.loginTypeKey, r = _this$_cache$keys.anonymousUuidKey;
                this._cache.removeStore(e), this._cache.removeStore(t);
                o = this._cache.getStore(n);

                if (o) {
                  _context5.next = 5;
                  break;
                }

                throw new Error("未登录CloudBase");

              case 5:
                i = {
                  refresh_token: o
                };
                _context5.next = 8;
                return this.request("auth.fetchAccessTokenWithRefreshToken", i);

              case 8:
                a = _context5.sent;

                if (!a.data.code) {
                  _context5.next = 21;
                  break;
                }

                _e9 = a.data.code;

                if (!("SIGN_PARAM_INVALID" === _e9 || "REFRESH_TOKEN_EXPIRED" === _e9 || "INVALID_REFRESH_TOKEN" === _e9)) {
                  _context5.next = 20;
                  break;
                }

                if (!(this._cache.getStore(s) === ie.ANONYMOUS && "INVALID_REFRESH_TOKEN" === _e9)) {
                  _context5.next = 19;
                  break;
                }

                _e10 = this._cache.getStore(r);
                _t5 = this._cache.getStore(n);
                _context5.next = 17;
                return this.send("auth.signInAnonymously", {
                  anonymous_uuid: _e10,
                  refresh_token: _t5
                });

              case 17:
                _s5 = _context5.sent;
                return _context5.abrupt("return", (this.setRefreshToken(_s5.refresh_token), this._refreshAccessToken()));

              case 19:
                Z(ne), this._cache.removeStore(n);

              case 20:
                throw new Error("\u5237\u65B0access token\u5931\u8D25\uFF1A".concat(a.data.code));

              case 21:
                if (!a.data.access_token) {
                  _context5.next = 23;
                  break;
                }

                return _context5.abrupt("return", (Z(oe), this._cache.setStore(e, a.data.access_token), this._cache.setStore(t, a.data.access_token_expire + Date.now()), {
                  accessToken: a.data.access_token,
                  accessTokenExpire: a.data.access_token_expire
                }));

              case 23:
                a.data.refresh_token && (this._cache.removeStore(n), this._cache.setStore(n, a.data.refresh_token), this._refreshAccessToken());

              case 24:
              case "end":
                return _context5.stop();
            }
          }
        }, _callee5, this);
      }));

      function _refreshAccessToken() {
        return _refreshAccessToken3.apply(this, arguments);
      }

      return _refreshAccessToken;
    }()
  }, {
    key: "getAccessToken",
    value: function () {
      var _getAccessToken = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee6() {
        var _this$_cache$keys2, e, t, n, s, r, o;

        return _regenerator.default.wrap(function _callee6$(_context6) {
          while (1) {
            switch (_context6.prev = _context6.next) {
              case 0:
                _this$_cache$keys2 = this._cache.keys, e = _this$_cache$keys2.accessTokenKey, t = _this$_cache$keys2.accessTokenExpireKey, n = _this$_cache$keys2.refreshTokenKey;

                if (this._cache.getStore(n)) {
                  _context6.next = 3;
                  break;
                }

                throw new Error("refresh token不存在，登录状态异常");

              case 3:
                s = this._cache.getStore(e), r = this._cache.getStore(t), o = !0;
                _context6.t0 = this._shouldRefreshAccessTokenHook;

                if (!_context6.t0) {
                  _context6.next = 9;
                  break;
                }

                _context6.next = 8;
                return this._shouldRefreshAccessTokenHook(s, r);

              case 8:
                _context6.t0 = !_context6.sent;

              case 9:
                _context6.t1 = _context6.t0;

                if (!_context6.t1) {
                  _context6.next = 12;
                  break;
                }

                o = !1;

              case 12:
                return _context6.abrupt("return", (!s || !r || r < Date.now()) && o ? this.refreshAccessToken() : {
                  accessToken: s,
                  accessTokenExpire: r
                });

              case 13:
              case "end":
                return _context6.stop();
            }
          }
        }, _callee6, this);
      }));

      function getAccessToken() {
        return _getAccessToken.apply(this, arguments);
      }

      return getAccessToken;
    }()
  }, {
    key: "request",
    value: function () {
      var _request = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee7(e, t, n) {
        var s, r, o, _e11, i, _e12, _e13, a, c, u, h, l, d, f, p, g;

        return _regenerator.default.wrap(function _callee7$(_context7) {
          while (1) {
            switch (_context7.prev = _context7.next) {
              case 0:
                s = "x-tcb-trace_".concat(this.config.env);
                r = "application/x-www-form-urlencoded";
                o = _objectSpread({
                  action: e,
                  env: this.config.env,
                  dataVersion: "2019-08-16"
                }, t);

                if (!(-1 === ae.indexOf(e))) {
                  _context7.next = 10;
                  break;
                }

                _e11 = this._cache.keys.refreshTokenKey;
                _context7.t0 = this._cache.getStore(_e11);

                if (!_context7.t0) {
                  _context7.next = 10;
                  break;
                }

                _context7.next = 9;
                return this.getAccessToken();

              case 9:
                o.access_token = _context7.sent.accessToken;

              case 10:
                if ("storage.uploadFile" === e) {
                  i = new FormData();

                  for (_e12 in i) {
                    i.hasOwnProperty(_e12) && void 0 !== i[_e12] && i.append(_e12, o[_e12]);
                  }

                  r = "multipart/form-data";
                } else {
                  r = "application/json", i = {};

                  for (_e13 in o) {
                    void 0 !== o[_e13] && (i[_e13] = o[_e13]);
                  }
                }

                a = {
                  headers: {
                    "content-type": r
                  }
                };
                n && n.onUploadProgress && (a.onUploadProgress = n.onUploadProgress);
                c = this._localCache.getStore(s);
                c && (a.headers["X-TCB-Trace"] = c);
                u = t.parse, h = t.inQuery, l = t.search;
                d = {
                  env: this.config.env
                };
                u && (d.parse = !0), h && (d = _objectSpread(_objectSpread({}, h), d));

                f = function (e, t) {
                  var n = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
                  var s = /\?/.test(t);
                  var r = "";

                  for (var _e14 in n) {
                    "" === r ? !s && (t += "?") : r += "&", r += "".concat(_e14, "=").concat(encodeURIComponent(n[_e14]));
                  }

                  return /^http(s)?\:\/\//.test(t += r) ? t : "".concat(e).concat(t);
                }(D, "//tcb-api.tencentcloudapi.com/web", d);

                l && (f += l);
                _context7.next = 22;
                return this.post(_objectSpread({
                  url: f,
                  data: i
                }, a));

              case 22:
                p = _context7.sent;
                g = p.header && p.header["x-tcb-trace"];

                if (!(g && this._localCache.setStore(s, g), 200 !== Number(p.status) && 200 !== Number(p.statusCode) || !p.data)) {
                  _context7.next = 26;
                  break;
                }

                throw new Error("network request error");

              case 26:
                return _context7.abrupt("return", p);

              case 27:
              case "end":
                return _context7.stop();
            }
          }
        }, _callee7, this);
      }));

      function request(_x4, _x5, _x6) {
        return _request.apply(this, arguments);
      }

      return request;
    }()
  }, {
    key: "send",
    value: function () {
      var _send = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee8(e) {
        var t,
            n,
            _n3,
            _args8 = arguments;

        return _regenerator.default.wrap(function _callee8$(_context8) {
          while (1) {
            switch (_context8.prev = _context8.next) {
              case 0:
                t = _args8.length > 1 && _args8[1] !== undefined ? _args8[1] : {};
                _context8.next = 3;
                return this.request(e, t, {
                  onUploadProgress: t.onUploadProgress
                });

              case 3:
                n = _context8.sent;

                if (!("ACCESS_TOKEN_EXPIRED" === n.data.code && -1 === ae.indexOf(e))) {
                  _context8.next = 13;
                  break;
                }

                _context8.next = 7;
                return this.refreshAccessToken();

              case 7:
                _context8.next = 9;
                return this.request(e, t, {
                  onUploadProgress: t.onUploadProgress
                });

              case 9:
                _n3 = _context8.sent;

                if (!_n3.data.code) {
                  _context8.next = 12;
                  break;
                }

                throw new Error("[".concat(_n3.data.code, "] ").concat(_n3.data.message));

              case 12:
                return _context8.abrupt("return", _n3.data);

              case 13:
                if (!n.data.code) {
                  _context8.next = 15;
                  break;
                }

                throw new Error("[".concat(n.data.code, "] ").concat(n.data.message));

              case 15:
                return _context8.abrupt("return", n.data);

              case 16:
              case "end":
                return _context8.stop();
            }
          }
        }, _callee8, this);
      }));

      function send(_x7) {
        return _send.apply(this, arguments);
      }

      return send;
    }()
  }, {
    key: "setRefreshToken",
    value: function setRefreshToken(e) {
      var _this$_cache$keys3 = this._cache.keys,
          t = _this$_cache$keys3.accessTokenKey,
          n = _this$_cache$keys3.accessTokenExpireKey,
          s = _this$_cache$keys3.refreshTokenKey;
      this._cache.removeStore(t), this._cache.removeStore(n), this._cache.setStore(s, e);
    }
  }]);

  return le;
}();

var de = {};

function fe(e) {
  return de[e];
}

var pe = /*#__PURE__*/function () {
  function pe(e) {
    _classCallCheck(this, pe);

    this.config = e, this._cache = J(e.env), this._request = fe(e.env);
  }

  _createClass(pe, [{
    key: "setRefreshToken",
    value: function setRefreshToken(e) {
      var _this$_cache$keys4 = this._cache.keys,
          t = _this$_cache$keys4.accessTokenKey,
          n = _this$_cache$keys4.accessTokenExpireKey,
          s = _this$_cache$keys4.refreshTokenKey;
      this._cache.removeStore(t), this._cache.removeStore(n), this._cache.setStore(s, e);
    }
  }, {
    key: "setAccessToken",
    value: function setAccessToken(e, t) {
      var _this$_cache$keys5 = this._cache.keys,
          n = _this$_cache$keys5.accessTokenKey,
          s = _this$_cache$keys5.accessTokenExpireKey;
      this._cache.setStore(n, e), this._cache.setStore(s, t);
    }
  }, {
    key: "refreshUserInfo",
    value: function () {
      var _refreshUserInfo = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee9() {
        var _yield$this$_request$, e;

        return _regenerator.default.wrap(function _callee9$(_context9) {
          while (1) {
            switch (_context9.prev = _context9.next) {
              case 0:
                _context9.next = 2;
                return this._request.send("auth.getUserInfo", {});

              case 2:
                _yield$this$_request$ = _context9.sent;
                e = _yield$this$_request$.data;
                return _context9.abrupt("return", (this.setLocalUserInfo(e), e));

              case 5:
              case "end":
                return _context9.stop();
            }
          }
        }, _callee9, this);
      }));

      function refreshUserInfo() {
        return _refreshUserInfo.apply(this, arguments);
      }

      return refreshUserInfo;
    }()
  }, {
    key: "setLocalUserInfo",
    value: function setLocalUserInfo(e) {
      var t = this._cache.keys.userInfoKey;

      this._cache.setStore(t, e);
    }
  }]);

  return pe;
}();

var ge = /*#__PURE__*/function () {
  function ge(e) {
    _classCallCheck(this, ge);

    if (!e) throw new Error("envId is not defined");
    this._envId = e, this._cache = J(this._envId), this._request = fe(this._envId), this.setUserInfo();
  }

  _createClass(ge, [{
    key: "linkWithTicket",
    value: function linkWithTicket(e) {
      if ("string" != typeof e) throw new Error("ticket must be string");
      return this._request.send("auth.linkWithTicket", {
        ticket: e
      });
    }
  }, {
    key: "linkWithRedirect",
    value: function linkWithRedirect(e) {
      e.signInWithRedirect();
    }
  }, {
    key: "updatePassword",
    value: function updatePassword(e, t) {
      return this._request.send("auth.updatePassword", {
        oldPassword: t,
        newPassword: e
      });
    }
  }, {
    key: "updateEmail",
    value: function updateEmail(e) {
      return this._request.send("auth.updateEmail", {
        newEmail: e
      });
    }
  }, {
    key: "updateUsername",
    value: function updateUsername(e) {
      if ("string" != typeof e) throw new Error("username must be a string");
      return this._request.send("auth.updateUsername", {
        username: e
      });
    }
  }, {
    key: "getLinkedUidList",
    value: function () {
      var _getLinkedUidList = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee10() {
        var _yield$this$_request$2, e, t, n;

        return _regenerator.default.wrap(function _callee10$(_context10) {
          while (1) {
            switch (_context10.prev = _context10.next) {
              case 0:
                _context10.next = 2;
                return this._request.send("auth.getLinkedUidList", {});

              case 2:
                _yield$this$_request$2 = _context10.sent;
                e = _yield$this$_request$2.data;
                t = !1;
                n = e.users;
                return _context10.abrupt("return", (n.forEach(function (e) {
                  e.wxOpenId && e.wxPublicId && (t = !0);
                }), {
                  users: n,
                  hasPrimaryUid: t
                }));

              case 7:
              case "end":
                return _context10.stop();
            }
          }
        }, _callee10, this);
      }));

      function getLinkedUidList() {
        return _getLinkedUidList.apply(this, arguments);
      }

      return getLinkedUidList;
    }()
  }, {
    key: "setPrimaryUid",
    value: function setPrimaryUid(e) {
      return this._request.send("auth.setPrimaryUid", {
        uid: e
      });
    }
  }, {
    key: "unlink",
    value: function unlink(e) {
      return this._request.send("auth.unlink", {
        platform: e
      });
    }
  }, {
    key: "update",
    value: function () {
      var _update = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee11(e) {
        var t, n, s, r, o, i, _yield$this$_request$3, a;

        return _regenerator.default.wrap(function _callee11$(_context11) {
          while (1) {
            switch (_context11.prev = _context11.next) {
              case 0:
                t = e.nickName;
                n = e.gender;
                s = e.avatarUrl;
                r = e.province;
                o = e.country;
                i = e.city;
                _context11.next = 8;
                return this._request.send("auth.updateUserInfo", {
                  nickName: t,
                  gender: n,
                  avatarUrl: s,
                  province: r,
                  country: o,
                  city: i
                });

              case 8:
                _yield$this$_request$3 = _context11.sent;
                a = _yield$this$_request$3.data;
                this.setLocalUserInfo(a);

              case 11:
              case "end":
                return _context11.stop();
            }
          }
        }, _callee11, this);
      }));

      function update(_x8) {
        return _update.apply(this, arguments);
      }

      return update;
    }()
  }, {
    key: "refresh",
    value: function () {
      var _refresh = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee12() {
        var _yield$this$_request$4, e;

        return _regenerator.default.wrap(function _callee12$(_context12) {
          while (1) {
            switch (_context12.prev = _context12.next) {
              case 0:
                _context12.next = 2;
                return this._request.send("auth.getUserInfo", {});

              case 2:
                _yield$this$_request$4 = _context12.sent;
                e = _yield$this$_request$4.data;
                return _context12.abrupt("return", (this.setLocalUserInfo(e), e));

              case 5:
              case "end":
                return _context12.stop();
            }
          }
        }, _callee12, this);
      }));

      function refresh() {
        return _refresh.apply(this, arguments);
      }

      return refresh;
    }()
  }, {
    key: "setUserInfo",
    value: function setUserInfo() {
      var _this10 = this;

      var e = this._cache.keys.userInfoKey,
          t = this._cache.getStore(e);

      ["uid", "loginType", "openid", "wxOpenId", "wxPublicId", "unionId", "qqMiniOpenId", "email", "hasPassword", "customUserId", "nickName", "gender", "avatarUrl"].forEach(function (e) {
        _this10[e] = t[e];
      }), this.location = {
        country: t.country,
        province: t.province,
        city: t.city
      };
    }
  }, {
    key: "setLocalUserInfo",
    value: function setLocalUserInfo(e) {
      var t = this._cache.keys.userInfoKey;
      this._cache.setStore(t, e), this.setUserInfo();
    }
  }]);

  return ge;
}();

var me = /*#__PURE__*/function () {
  function me(e) {
    _classCallCheck(this, me);

    if (!e) throw new Error("envId is not defined");
    this._cache = J(e);

    var _this$_cache$keys6 = this._cache.keys,
        t = _this$_cache$keys6.refreshTokenKey,
        n = _this$_cache$keys6.accessTokenKey,
        s = _this$_cache$keys6.accessTokenExpireKey,
        r = this._cache.getStore(t),
        o = this._cache.getStore(n),
        i = this._cache.getStore(s);

    this.credential = {
      refreshToken: r,
      accessToken: o,
      accessTokenExpire: i
    }, this.user = new ge(e);
  }

  _createClass(me, [{
    key: "isAnonymousAuth",
    get: function get() {
      return this.loginType === ie.ANONYMOUS;
    }
  }, {
    key: "isCustomAuth",
    get: function get() {
      return this.loginType === ie.CUSTOM;
    }
  }, {
    key: "isWeixinAuth",
    get: function get() {
      return this.loginType === ie.WECHAT || this.loginType === ie.WECHAT_OPEN || this.loginType === ie.WECHAT_PUBLIC;
    }
  }, {
    key: "loginType",
    get: function get() {
      return this._cache.getStore(this._cache.keys.loginTypeKey);
    }
  }]);

  return me;
}();

var ye = /*#__PURE__*/function (_pe) {
  _inherits(ye, _pe);

  var _super5 = _createSuper(ye);

  function ye() {
    _classCallCheck(this, ye);

    return _super5.apply(this, arguments);
  }

  _createClass(ye, [{
    key: "signIn",
    value: function () {
      var _signIn = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee13() {
        var _this$_cache$keys7, e, t, n, s, r, _e15;

        return _regenerator.default.wrap(function _callee13$(_context13) {
          while (1) {
            switch (_context13.prev = _context13.next) {
              case 0:
                this._cache.updatePersistence("local");

                _this$_cache$keys7 = this._cache.keys;
                e = _this$_cache$keys7.anonymousUuidKey;
                t = _this$_cache$keys7.refreshTokenKey;
                n = this._cache.getStore(e) || void 0;
                s = this._cache.getStore(t) || void 0;
                _context13.next = 8;
                return this._request.send("auth.signInAnonymously", {
                  anonymous_uuid: n,
                  refresh_token: s
                });

              case 8:
                r = _context13.sent;

                if (!(r.uuid && r.refresh_token)) {
                  _context13.next = 20;
                  break;
                }

                this._setAnonymousUUID(r.uuid);

                this.setRefreshToken(r.refresh_token);
                _context13.next = 14;
                return this._request.refreshAccessToken();

              case 14:
                Z(te);
                Z(se, {
                  env: this.config.env,
                  loginType: ie.ANONYMOUS,
                  persistence: "local"
                });
                _e15 = new me(this.config.env);
                _context13.next = 19;
                return _e15.user.refresh();

              case 19:
                return _context13.abrupt("return", _e15);

              case 20:
                throw new Error("匿名登录失败");

              case 21:
              case "end":
                return _context13.stop();
            }
          }
        }, _callee13, this);
      }));

      function signIn() {
        return _signIn.apply(this, arguments);
      }

      return signIn;
    }()
  }, {
    key: "linkAndRetrieveDataWithTicket",
    value: function () {
      var _linkAndRetrieveDataWithTicket = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee14(e) {
        var _this$_cache$keys8, t, n, s, r, o;

        return _regenerator.default.wrap(function _callee14$(_context14) {
          while (1) {
            switch (_context14.prev = _context14.next) {
              case 0:
                _this$_cache$keys8 = this._cache.keys;
                t = _this$_cache$keys8.anonymousUuidKey;
                n = _this$_cache$keys8.refreshTokenKey;
                s = this._cache.getStore(t);
                r = this._cache.getStore(n);
                _context14.next = 7;
                return this._request.send("auth.linkAndRetrieveDataWithTicket", {
                  anonymous_uuid: s,
                  refresh_token: r,
                  ticket: e
                });

              case 7:
                o = _context14.sent;

                if (!o.refresh_token) {
                  _context14.next = 16;
                  break;
                }

                this._clearAnonymousUUID();

                this.setRefreshToken(o.refresh_token);
                _context14.next = 13;
                return this._request.refreshAccessToken();

              case 13:
                Z(re, {
                  env: this.config.env
                });
                Z(se, {
                  loginType: ie.CUSTOM,
                  persistence: "local"
                });
                return _context14.abrupt("return", {
                  credential: {
                    refreshToken: o.refresh_token
                  }
                });

              case 16:
                throw new Error("匿名转化失败");

              case 17:
              case "end":
                return _context14.stop();
            }
          }
        }, _callee14, this);
      }));

      function linkAndRetrieveDataWithTicket(_x9) {
        return _linkAndRetrieveDataWithTicket.apply(this, arguments);
      }

      return linkAndRetrieveDataWithTicket;
    }()
  }, {
    key: "_setAnonymousUUID",
    value: function _setAnonymousUUID(e) {
      var _this$_cache$keys9 = this._cache.keys,
          t = _this$_cache$keys9.anonymousUuidKey,
          n = _this$_cache$keys9.loginTypeKey;
      this._cache.removeStore(t), this._cache.setStore(t, e), this._cache.setStore(n, ie.ANONYMOUS);
    }
  }, {
    key: "_clearAnonymousUUID",
    value: function _clearAnonymousUUID() {
      this._cache.removeStore(this._cache.keys.anonymousUuidKey);
    }
  }]);

  return ye;
}(pe);

var _e = /*#__PURE__*/function (_pe2) {
  _inherits(_e, _pe2);

  var _super6 = _createSuper(_e);

  function _e() {
    _classCallCheck(this, _e);

    return _super6.apply(this, arguments);
  }

  _createClass(_e, [{
    key: "signIn",
    value: function () {
      var _signIn2 = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee15(e) {
        var t, n;
        return _regenerator.default.wrap(function _callee15$(_context15) {
          while (1) {
            switch (_context15.prev = _context15.next) {
              case 0:
                if (!("string" != typeof e)) {
                  _context15.next = 2;
                  break;
                }

                throw new Error("ticket must be a string");

              case 2:
                t = this._cache.keys.refreshTokenKey;
                _context15.next = 5;
                return this._request.send("auth.signInWithTicket", {
                  ticket: e,
                  refresh_token: this._cache.getStore(t) || ""
                });

              case 5:
                n = _context15.sent;

                if (!n.refresh_token) {
                  _context15.next = 15;
                  break;
                }

                this.setRefreshToken(n.refresh_token);
                _context15.next = 10;
                return this._request.refreshAccessToken();

              case 10:
                Z(te);
                Z(se, {
                  env: this.config.env,
                  loginType: ie.CUSTOM,
                  persistence: this.config.persistence
                });
                _context15.next = 14;
                return this.refreshUserInfo();

              case 14:
                return _context15.abrupt("return", new me(this.config.env));

              case 15:
                throw new Error("自定义登录失败");

              case 16:
              case "end":
                return _context15.stop();
            }
          }
        }, _callee15, this);
      }));

      function signIn(_x10) {
        return _signIn2.apply(this, arguments);
      }

      return signIn;
    }()
  }]);

  return _e;
}(pe);

var we = /*#__PURE__*/function (_pe3) {
  _inherits(we, _pe3);

  var _super7 = _createSuper(we);

  function we() {
    _classCallCheck(this, we);

    return _super7.apply(this, arguments);
  }

  _createClass(we, [{
    key: "signIn",
    value: function () {
      var _signIn3 = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee16(e, t) {
        var n, s, r, o, i;
        return _regenerator.default.wrap(function _callee16$(_context16) {
          while (1) {
            switch (_context16.prev = _context16.next) {
              case 0:
                if (!("string" != typeof e)) {
                  _context16.next = 2;
                  break;
                }

                throw new Error("email must be a string");

              case 2:
                n = this._cache.keys.refreshTokenKey;
                _context16.next = 5;
                return this._request.send("auth.signIn", {
                  loginType: "EMAIL",
                  email: e,
                  password: t,
                  refresh_token: this._cache.getStore(n) || ""
                });

              case 5:
                s = _context16.sent;
                r = s.refresh_token;
                o = s.access_token;
                i = s.access_token_expire;

                if (!r) {
                  _context16.next = 22;
                  break;
                }

                this.setRefreshToken(r);

                if (!(o && i)) {
                  _context16.next = 15;
                  break;
                }

                this.setAccessToken(o, i);
                _context16.next = 17;
                break;

              case 15:
                _context16.next = 17;
                return this._request.refreshAccessToken();

              case 17:
                _context16.next = 19;
                return this.refreshUserInfo();

              case 19:
                Z(te);
                Z(se, {
                  env: this.config.env,
                  loginType: ie.EMAIL,
                  persistence: this.config.persistence
                });
                return _context16.abrupt("return", new me(this.config.env));

              case 22:
                throw s.code ? new Error("\u90AE\u7BB1\u767B\u5F55\u5931\u8D25: [".concat(s.code, "] ").concat(s.message)) : new Error("邮箱登录失败");

              case 23:
              case "end":
                return _context16.stop();
            }
          }
        }, _callee16, this);
      }));

      function signIn(_x11, _x12) {
        return _signIn3.apply(this, arguments);
      }

      return signIn;
    }()
  }, {
    key: "activate",
    value: function () {
      var _activate = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee17(e) {
        return _regenerator.default.wrap(function _callee17$(_context17) {
          while (1) {
            switch (_context17.prev = _context17.next) {
              case 0:
                return _context17.abrupt("return", this._request.send("auth.activateEndUserMail", {
                  token: e
                }));

              case 1:
              case "end":
                return _context17.stop();
            }
          }
        }, _callee17, this);
      }));

      function activate(_x13) {
        return _activate.apply(this, arguments);
      }

      return activate;
    }()
  }, {
    key: "resetPasswordWithToken",
    value: function () {
      var _resetPasswordWithToken = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee18(e, t) {
        return _regenerator.default.wrap(function _callee18$(_context18) {
          while (1) {
            switch (_context18.prev = _context18.next) {
              case 0:
                return _context18.abrupt("return", this._request.send("auth.resetPasswordWithToken", {
                  token: e,
                  newPassword: t
                }));

              case 1:
              case "end":
                return _context18.stop();
            }
          }
        }, _callee18, this);
      }));

      function resetPasswordWithToken(_x14, _x15) {
        return _resetPasswordWithToken.apply(this, arguments);
      }

      return resetPasswordWithToken;
    }()
  }]);

  return we;
}(pe);

var ke = /*#__PURE__*/function (_pe4) {
  _inherits(ke, _pe4);

  var _super8 = _createSuper(ke);

  function ke() {
    _classCallCheck(this, ke);

    return _super8.apply(this, arguments);
  }

  _createClass(ke, [{
    key: "signIn",
    value: function () {
      var _signIn4 = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee19(e, t) {
        var n, s, r, o, i;
        return _regenerator.default.wrap(function _callee19$(_context19) {
          while (1) {
            switch (_context19.prev = _context19.next) {
              case 0:
                if (!("string" != typeof e)) {
                  _context19.next = 2;
                  break;
                }

                throw new Error("username must be a string");

              case 2:
                "string" != typeof t && (t = "", console.warn("password is empty"));
                n = this._cache.keys.refreshTokenKey;
                _context19.next = 6;
                return this._request.send("auth.signIn", {
                  loginType: ie.USERNAME,
                  username: e,
                  password: t,
                  refresh_token: this._cache.getStore(n) || ""
                });

              case 6:
                s = _context19.sent;
                r = s.refresh_token;
                o = s.access_token_expire;
                i = s.access_token;

                if (!r) {
                  _context19.next = 23;
                  break;
                }

                this.setRefreshToken(r);

                if (!(i && o)) {
                  _context19.next = 16;
                  break;
                }

                this.setAccessToken(i, o);
                _context19.next = 18;
                break;

              case 16:
                _context19.next = 18;
                return this._request.refreshAccessToken();

              case 18:
                _context19.next = 20;
                return this.refreshUserInfo();

              case 20:
                Z(te);
                Z(se, {
                  env: this.config.env,
                  loginType: ie.USERNAME,
                  persistence: this.config.persistence
                });
                return _context19.abrupt("return", new me(this.config.env));

              case 23:
                throw s.code ? new Error("\u7528\u6237\u540D\u5BC6\u7801\u767B\u5F55\u5931\u8D25: [".concat(s.code, "] ").concat(s.message)) : new Error("用户名密码登录失败");

              case 24:
              case "end":
                return _context19.stop();
            }
          }
        }, _callee19, this);
      }));

      function signIn(_x16, _x17) {
        return _signIn4.apply(this, arguments);
      }

      return signIn;
    }()
  }]);

  return ke;
}(pe);

var Se = /*#__PURE__*/function () {
  function Se(e) {
    _classCallCheck(this, Se);

    this.config = e, this._cache = J(e.env), this._request = fe(e.env), this._onAnonymousConverted = this._onAnonymousConverted.bind(this), this._onLoginTypeChanged = this._onLoginTypeChanged.bind(this), Q(se, this._onLoginTypeChanged);
  }

  _createClass(Se, [{
    key: "currentUser",
    get: function get() {
      var e = this.hasLoginState();
      return e && e.user || null;
    }
  }, {
    key: "loginType",
    get: function get() {
      return this._cache.getStore(this._cache.keys.loginTypeKey);
    }
  }, {
    key: "anonymousAuthProvider",
    value: function anonymousAuthProvider() {
      return new ye(this.config);
    }
  }, {
    key: "customAuthProvider",
    value: function customAuthProvider() {
      return new _e(this.config);
    }
  }, {
    key: "emailAuthProvider",
    value: function emailAuthProvider() {
      return new we(this.config);
    }
  }, {
    key: "usernameAuthProvider",
    value: function usernameAuthProvider() {
      return new ke(this.config);
    }
  }, {
    key: "signInAnonymously",
    value: function () {
      var _signInAnonymously = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee20() {
        return _regenerator.default.wrap(function _callee20$(_context20) {
          while (1) {
            switch (_context20.prev = _context20.next) {
              case 0:
                return _context20.abrupt("return", new ye(this.config).signIn());

              case 1:
              case "end":
                return _context20.stop();
            }
          }
        }, _callee20, this);
      }));

      function signInAnonymously() {
        return _signInAnonymously.apply(this, arguments);
      }

      return signInAnonymously;
    }()
  }, {
    key: "signInWithEmailAndPassword",
    value: function () {
      var _signInWithEmailAndPassword = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee21(e, t) {
        return _regenerator.default.wrap(function _callee21$(_context21) {
          while (1) {
            switch (_context21.prev = _context21.next) {
              case 0:
                return _context21.abrupt("return", new we(this.config).signIn(e, t));

              case 1:
              case "end":
                return _context21.stop();
            }
          }
        }, _callee21, this);
      }));

      function signInWithEmailAndPassword(_x18, _x19) {
        return _signInWithEmailAndPassword.apply(this, arguments);
      }

      return signInWithEmailAndPassword;
    }()
  }, {
    key: "signInWithUsernameAndPassword",
    value: function signInWithUsernameAndPassword(e, t) {
      return new ke(this.config).signIn(e, t);
    }
  }, {
    key: "linkAndRetrieveDataWithTicket",
    value: function () {
      var _linkAndRetrieveDataWithTicket2 = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee22(e) {
        return _regenerator.default.wrap(function _callee22$(_context22) {
          while (1) {
            switch (_context22.prev = _context22.next) {
              case 0:
                this._anonymousAuthProvider || (this._anonymousAuthProvider = new ye(this.config)), Q(re, this._onAnonymousConverted);
                _context22.next = 3;
                return this._anonymousAuthProvider.linkAndRetrieveDataWithTicket(e);

              case 3:
                return _context22.abrupt("return", _context22.sent);

              case 4:
              case "end":
                return _context22.stop();
            }
          }
        }, _callee22, this);
      }));

      function linkAndRetrieveDataWithTicket(_x20) {
        return _linkAndRetrieveDataWithTicket2.apply(this, arguments);
      }

      return linkAndRetrieveDataWithTicket;
    }()
  }, {
    key: "signOut",
    value: function () {
      var _signOut = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee23() {
        var _this$_cache$keys10, e, t, n, s, r;

        return _regenerator.default.wrap(function _callee23$(_context23) {
          while (1) {
            switch (_context23.prev = _context23.next) {
              case 0:
                if (!(this.loginType === ie.ANONYMOUS)) {
                  _context23.next = 2;
                  break;
                }

                throw new Error("匿名用户不支持登出操作");

              case 2:
                _this$_cache$keys10 = this._cache.keys, e = _this$_cache$keys10.refreshTokenKey, t = _this$_cache$keys10.accessTokenKey, n = _this$_cache$keys10.accessTokenExpireKey, s = this._cache.getStore(e);

                if (s) {
                  _context23.next = 5;
                  break;
                }

                return _context23.abrupt("return");

              case 5:
                _context23.next = 7;
                return this._request.send("auth.logout", {
                  refresh_token: s
                });

              case 7:
                r = _context23.sent;
                return _context23.abrupt("return", (this._cache.removeStore(e), this._cache.removeStore(t), this._cache.removeStore(n), Z(te), Z(se, {
                  env: this.config.env,
                  loginType: ie.NULL,
                  persistence: this.config.persistence
                }), r));

              case 9:
              case "end":
                return _context23.stop();
            }
          }
        }, _callee23, this);
      }));

      function signOut() {
        return _signOut.apply(this, arguments);
      }

      return signOut;
    }()
  }, {
    key: "signUpWithEmailAndPassword",
    value: function () {
      var _signUpWithEmailAndPassword = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee24(e, t) {
        return _regenerator.default.wrap(function _callee24$(_context24) {
          while (1) {
            switch (_context24.prev = _context24.next) {
              case 0:
                return _context24.abrupt("return", this._request.send("auth.signUpWithEmailAndPassword", {
                  email: e,
                  password: t
                }));

              case 1:
              case "end":
                return _context24.stop();
            }
          }
        }, _callee24, this);
      }));

      function signUpWithEmailAndPassword(_x21, _x22) {
        return _signUpWithEmailAndPassword.apply(this, arguments);
      }

      return signUpWithEmailAndPassword;
    }()
  }, {
    key: "sendPasswordResetEmail",
    value: function () {
      var _sendPasswordResetEmail = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee25(e) {
        return _regenerator.default.wrap(function _callee25$(_context25) {
          while (1) {
            switch (_context25.prev = _context25.next) {
              case 0:
                return _context25.abrupt("return", this._request.send("auth.sendPasswordResetEmail", {
                  email: e
                }));

              case 1:
              case "end":
                return _context25.stop();
            }
          }
        }, _callee25, this);
      }));

      function sendPasswordResetEmail(_x23) {
        return _sendPasswordResetEmail.apply(this, arguments);
      }

      return sendPasswordResetEmail;
    }()
  }, {
    key: "onLoginStateChanged",
    value: function onLoginStateChanged(e) {
      var _this11 = this;

      Q(te, function () {
        var t = _this11.hasLoginState();

        e.call(_this11, t);
      });
      var t = this.hasLoginState();
      e.call(this, t);
    }
  }, {
    key: "onLoginStateExpired",
    value: function onLoginStateExpired(e) {
      Q(ne, e.bind(this));
    }
  }, {
    key: "onAccessTokenRefreshed",
    value: function onAccessTokenRefreshed(e) {
      Q(oe, e.bind(this));
    }
  }, {
    key: "onAnonymousConverted",
    value: function onAnonymousConverted(e) {
      Q(re, e.bind(this));
    }
  }, {
    key: "onLoginTypeChanged",
    value: function onLoginTypeChanged(e) {
      var _this12 = this;

      Q(se, function () {
        var t = _this12.hasLoginState();

        e.call(_this12, t);
      });
    }
  }, {
    key: "getAccessToken",
    value: function () {
      var _getAccessToken2 = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee26() {
        return _regenerator.default.wrap(function _callee26$(_context26) {
          while (1) {
            switch (_context26.prev = _context26.next) {
              case 0:
                _context26.next = 2;
                return this._request.getAccessToken();

              case 2:
                _context26.t0 = _context26.sent.accessToken;
                _context26.t1 = this.config.env;
                return _context26.abrupt("return", {
                  accessToken: _context26.t0,
                  env: _context26.t1
                });

              case 5:
              case "end":
                return _context26.stop();
            }
          }
        }, _callee26, this);
      }));

      function getAccessToken() {
        return _getAccessToken2.apply(this, arguments);
      }

      return getAccessToken;
    }()
  }, {
    key: "hasLoginState",
    value: function hasLoginState() {
      var e = this._cache.keys.refreshTokenKey;
      return this._cache.getStore(e) ? new me(this.config.env) : null;
    }
  }, {
    key: "isUsernameRegistered",
    value: function () {
      var _isUsernameRegistered = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee27(e) {
        var _yield$this$_request$5, t;

        return _regenerator.default.wrap(function _callee27$(_context27) {
          while (1) {
            switch (_context27.prev = _context27.next) {
              case 0:
                if (!("string" != typeof e)) {
                  _context27.next = 2;
                  break;
                }

                throw new Error("username must be a string");

              case 2:
                _context27.next = 4;
                return this._request.send("auth.isUsernameRegistered", {
                  username: e
                });

              case 4:
                _yield$this$_request$5 = _context27.sent;
                t = _yield$this$_request$5.data;
                return _context27.abrupt("return", t && t.isRegistered);

              case 7:
              case "end":
                return _context27.stop();
            }
          }
        }, _callee27, this);
      }));

      function isUsernameRegistered(_x24) {
        return _isUsernameRegistered.apply(this, arguments);
      }

      return isUsernameRegistered;
    }()
  }, {
    key: "getLoginState",
    value: function getLoginState() {
      return Promise.resolve(this.hasLoginState());
    }
  }, {
    key: "signInWithTicket",
    value: function () {
      var _signInWithTicket = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee28(e) {
        return _regenerator.default.wrap(function _callee28$(_context28) {
          while (1) {
            switch (_context28.prev = _context28.next) {
              case 0:
                return _context28.abrupt("return", new _e(this.config).signIn(e));

              case 1:
              case "end":
                return _context28.stop();
            }
          }
        }, _callee28, this);
      }));

      function signInWithTicket(_x25) {
        return _signInWithTicket.apply(this, arguments);
      }

      return signInWithTicket;
    }()
  }, {
    key: "shouldRefreshAccessToken",
    value: function shouldRefreshAccessToken(e) {
      this._request._shouldRefreshAccessTokenHook = e.bind(this);
    }
  }, {
    key: "getUserInfo",
    value: function getUserInfo() {
      return this._request.send("auth.getUserInfo", {}).then(function (e) {
        return e.code ? e : _objectSpread(_objectSpread({}, e.data), {}, {
          requestId: e.seqId
        });
      });
    }
  }, {
    key: "getAuthHeader",
    value: function getAuthHeader() {
      var _this$_cache$keys11 = this._cache.keys,
          e = _this$_cache$keys11.refreshTokenKey,
          t = _this$_cache$keys11.accessTokenKey,
          n = this._cache.getStore(e);

      return {
        "x-cloudbase-credentials": this._cache.getStore(t) + "/@@/" + n
      };
    }
  }, {
    key: "_onAnonymousConverted",
    value: function _onAnonymousConverted(e) {
      var t = e.data.env;
      t === this.config.env && this._cache.updatePersistence(this.config.persistence);
    }
  }, {
    key: "_onLoginTypeChanged",
    value: function _onLoginTypeChanged(e) {
      var _e$data = e.data,
          t = _e$data.loginType,
          n = _e$data.persistence,
          s = _e$data.env;
      s === this.config.env && (this._cache.updatePersistence(n), this._cache.setStore(this._cache.keys.loginTypeKey, t));
    }
  }]);

  return Se;
}();

var ve = function ve(e, t) {
  t = t || F();
  var n = fe(this.config.env),
      s = e.cloudPath,
      r = e.filePath,
      o = e.onUploadProgress,
      _e$fileType = e.fileType,
      i = _e$fileType === void 0 ? "image" : _e$fileType;
  return n.send("storage.getUploadMetadata", {
    path: s
  }).then(function (e) {
    var _e$data2 = e.data,
        a = _e$data2.url,
        c = _e$data2.authorization,
        u = _e$data2.token,
        h = _e$data2.fileId,
        l = _e$data2.cosFileId,
        d = e.requestId,
        f = {
      key: s,
      signature: c,
      "x-cos-meta-fileid": l,
      success_action_status: "201",
      "x-cos-security-token": u
    };
    n.upload({
      url: a,
      data: f,
      file: r,
      name: s,
      fileType: i,
      onUploadProgress: o
    }).then(function (e) {
      201 === e.statusCode ? t(null, {
        fileID: h,
        requestId: d
      }) : t(new Error("STORAGE_REQUEST_FAIL: ".concat(e.data)));
    }).catch(function (e) {
      t(e);
    });
  }).catch(function (e) {
    t(e);
  }), t.promise;
},
    Te = function Te(e, t) {
  t = t || F();
  var n = fe(this.config.env),
      s = e.cloudPath;
  return n.send("storage.getUploadMetadata", {
    path: s
  }).then(function (e) {
    t(null, e);
  }).catch(function (e) {
    t(e);
  }), t.promise;
},
    Pe = function Pe(_ref5, t) {
  var e = _ref5.fileList;
  if (t = t || F(), !e || !Array.isArray(e)) return {
    code: "INVALID_PARAM",
    message: "fileList必须是非空的数组"
  };

  var _iterator3 = _createForOfIteratorHelper(e),
      _step3;

  try {
    for (_iterator3.s(); !(_step3 = _iterator3.n()).done;) {
      var _t6 = _step3.value;
      if (!_t6 || "string" != typeof _t6) return {
        code: "INVALID_PARAM",
        message: "fileList的元素必须是非空的字符串"
      };
    }
  } catch (err) {
    _iterator3.e(err);
  } finally {
    _iterator3.f();
  }

  var n = {
    fileid_list: e
  };
  return fe(this.config.env).send("storage.batchDeleteFile", n).then(function (e) {
    e.code ? t(null, e) : t(null, {
      fileList: e.data.delete_list,
      requestId: e.requestId
    });
  }).catch(function (e) {
    t(e);
  }), t.promise;
},
    Ae = function Ae(_ref6, t) {
  var e = _ref6.fileList;
  t = t || F(), e && Array.isArray(e) || t(null, {
    code: "INVALID_PARAM",
    message: "fileList必须是非空的数组"
  });
  var n = [];

  var _iterator4 = _createForOfIteratorHelper(e),
      _step4;

  try {
    for (_iterator4.s(); !(_step4 = _iterator4.n()).done;) {
      var _s6 = _step4.value;
      "object" == _typeof(_s6) ? (_s6.hasOwnProperty("fileID") && _s6.hasOwnProperty("maxAge") || t(null, {
        code: "INVALID_PARAM",
        message: "fileList的元素必须是包含fileID和maxAge的对象"
      }), n.push({
        fileid: _s6.fileID,
        max_age: _s6.maxAge
      })) : "string" == typeof _s6 ? n.push({
        fileid: _s6
      }) : t(null, {
        code: "INVALID_PARAM",
        message: "fileList的元素必须是字符串"
      });
    }
  } catch (err) {
    _iterator4.e(err);
  } finally {
    _iterator4.f();
  }

  var s = {
    file_list: n
  };
  return fe(this.config.env).send("storage.batchGetDownloadUrl", s).then(function (e) {
    e.code ? t(null, e) : t(null, {
      fileList: e.data.download_list,
      requestId: e.requestId
    });
  }).catch(function (e) {
    t(e);
  }), t.promise;
},
    Ie = /*#__PURE__*/function () {
  var _ref8 = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee29(_ref7, t) {
    var e, n, s, r;
    return _regenerator.default.wrap(function _callee29$(_context29) {
      while (1) {
        switch (_context29.prev = _context29.next) {
          case 0:
            e = _ref7.fileID;
            _context29.next = 3;
            return Ae.call(this, {
              fileList: [{
                fileID: e,
                maxAge: 600
              }]
            });

          case 3:
            n = _context29.sent.fileList[0];

            if (!("SUCCESS" !== n.code)) {
              _context29.next = 6;
              break;
            }

            return _context29.abrupt("return", t ? t(n) : new Promise(function (e) {
              e(n);
            }));

          case 6:
            s = fe(this.config.env);
            r = n.download_url;

            if (!(r = encodeURI(r), !t)) {
              _context29.next = 10;
              break;
            }

            return _context29.abrupt("return", s.download({
              url: r
            }));

          case 10:
            _context29.t0 = t;
            _context29.next = 13;
            return s.download({
              url: r
            });

          case 13:
            _context29.t1 = _context29.sent;
            (0, _context29.t0)(_context29.t1);

          case 15:
          case "end":
            return _context29.stop();
        }
      }
    }, _callee29, this);
  }));

  return function Ie(_x26, _x27) {
    return _ref8.apply(this, arguments);
  };
}(),
    Ee = function Ee(_ref9, o) {
  var e = _ref9.name,
      t = _ref9.data,
      n = _ref9.query,
      s = _ref9.parse,
      r = _ref9.search;
  var i = o || F();
  var a;

  try {
    a = t ? JSON.stringify(t) : "";
  } catch (e) {
    return Promise.reject(e);
  }

  if (!e) return Promise.reject(new Error("函数名不能为空"));
  var c = {
    inQuery: n,
    parse: s,
    search: r,
    function_name: e,
    request_data: a
  };
  return fe(this.config.env).send("functions.invokeFunction", c).then(function (e) {
    if (e.code) i(null, e);else {
      var _t7 = e.data.response_data;
      if (s) i(null, {
        result: _t7,
        requestId: e.requestId
      });else try {
        _t7 = JSON.parse(e.data.response_data), i(null, {
          result: _t7,
          requestId: e.requestId
        });
      } catch (e) {
        i(new Error("response data must be json"));
      }
    }
    return i.promise;
  }).catch(function (e) {
    i(e);
  }), i.promise;
},
    be = {
  timeout: 15e3,
  persistence: "session"
},
    Oe = {};

var Ue = /*#__PURE__*/function () {
  function Ue(e) {
    _classCallCheck(this, Ue);

    this.config = e || this.config, this.authObj = void 0;
  }

  _createClass(Ue, [{
    key: "init",
    value: function init(e) {
      switch (j.adapter || (this.requestClient = new j.adapter.reqClass({
        timeout: e.timeout || 5e3,
        timeoutMsg: "\u8BF7\u6C42\u5728".concat((e.timeout || 5e3) / 1e3, "s\u5185\u672A\u5B8C\u6210\uFF0C\u5DF2\u4E2D\u65AD")
      })), this.config = _objectSpread(_objectSpread({}, be), e), !0) {
        case this.config.timeout > 6e5:
          console.warn("timeout大于可配置上限[10分钟]，已重置为上限数值"), this.config.timeout = 6e5;
          break;

        case this.config.timeout < 100:
          console.warn("timeout小于可配置下限[100ms]，已重置为下限数值"), this.config.timeout = 100;
      }

      return new Ue(this.config);
    }
  }, {
    key: "auth",
    value: function auth() {
      var _ref10 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
          e = _ref10.persistence;

      if (this.authObj) return this.authObj;
      var t = e || j.adapter.primaryStorage || be.persistence;
      var n;
      return t !== this.config.persistence && (this.config.persistence = t), function (e) {
        var t = e.env;
        z[t] = new W(e), V[t] = new W(_objectSpread(_objectSpread({}, e), {}, {
          persistence: "local"
        }));
      }(this.config), n = this.config, de[n.env] = new le(n), this.authObj = new Se(this.config), this.authObj;
    }
  }, {
    key: "on",
    value: function on(e, t) {
      return Q.apply(this, [e, t]);
    }
  }, {
    key: "off",
    value: function off(e, t) {
      return ee.apply(this, [e, t]);
    }
  }, {
    key: "callFunction",
    value: function callFunction(e, t) {
      return Ee.apply(this, [e, t]);
    }
  }, {
    key: "deleteFile",
    value: function deleteFile(e, t) {
      return Pe.apply(this, [e, t]);
    }
  }, {
    key: "getTempFileURL",
    value: function getTempFileURL(e, t) {
      return Ae.apply(this, [e, t]);
    }
  }, {
    key: "downloadFile",
    value: function downloadFile(e, t) {
      return Ie.apply(this, [e, t]);
    }
  }, {
    key: "uploadFile",
    value: function uploadFile(e, t) {
      return ve.apply(this, [e, t]);
    }
  }, {
    key: "getUploadMetadata",
    value: function getUploadMetadata(e, t) {
      return Te.apply(this, [e, t]);
    }
  }, {
    key: "registerExtension",
    value: function registerExtension(e) {
      Oe[e.name] = e;
    }
  }, {
    key: "invokeExtension",
    value: function () {
      var _invokeExtension = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee30(e, t) {
        var n;
        return _regenerator.default.wrap(function _callee30$(_context30) {
          while (1) {
            switch (_context30.prev = _context30.next) {
              case 0:
                n = Oe[e];

                if (n) {
                  _context30.next = 3;
                  break;
                }

                throw Error("\u6269\u5C55".concat(e, " \u5FC5\u987B\u5148\u6CE8\u518C"));

              case 3:
                _context30.next = 5;
                return n.invoke(t, this);

              case 5:
                return _context30.abrupt("return", _context30.sent);

              case 6:
              case "end":
                return _context30.stop();
            }
          }
        }, _callee30, this);
      }));

      function invokeExtension(_x28, _x29) {
        return _invokeExtension.apply(this, arguments);
      }

      return invokeExtension;
    }()
  }, {
    key: "useAdapters",
    value: function useAdapters(e) {
      var _ref11 = $(e) || {},
          t = _ref11.adapter,
          n = _ref11.runtime;

      t && (j.adapter = t), n && (j.runtime = n);
    }
  }]);

  return Ue;
}();

var Ce = new Ue();

function xe(e, t, n) {
  void 0 === n && (n = {});
  var s = /\?/.test(t),
      r = "";

  for (var o in n) {
    "" === r ? !s && (t += "?") : r += "&", r += o + "=" + encodeURIComponent(n[o]);
  }

  return /^http(s)?:\/\//.test(t += r) ? t : "" + e + t;
}

var De = /*#__PURE__*/function () {
  function De() {
    _classCallCheck(this, De);
  }

  _createClass(De, [{
    key: "post",
    value: function post(e) {
      var t = e.url,
          n = e.data,
          s = e.headers;
      return new Promise(function (e, r) {
        U.request({
          url: xe("https:", t),
          data: n,
          method: "POST",
          header: s,
          success: function success(t) {
            e(t);
          },
          fail: function fail(e) {
            r(e);
          }
        });
      });
    }
  }, {
    key: "upload",
    value: function upload(e) {
      return new Promise(function (t, n) {
        var s = e.url,
            r = e.file,
            o = e.data,
            i = e.headers,
            a = e.fileType,
            c = U.uploadFile({
          url: xe("https:", s),
          name: "file",
          formData: Object.assign({}, o),
          filePath: r,
          fileType: a,
          header: i,
          success: function success(e) {
            var n = {
              statusCode: e.statusCode,
              data: e.data || {}
            };
            200 === e.statusCode && o.success_action_status && (n.statusCode = parseInt(o.success_action_status, 10)), t(n);
          },
          fail: function fail(e) {
            u && "mp-alipay" === h && console.warn("支付宝小程序开发工具上传腾讯云时无法准确判断是否上传成功，请使用真机测试"), n(new Error(e.errMsg || "uploadFile:fail"));
          }
        });
        "function" == typeof e.onUploadProgress && c && "function" == typeof c.onProgressUpdate && c.onProgressUpdate(function (t) {
          e.onUploadProgress({
            loaded: t.totalBytesSent,
            total: t.totalBytesExpectedToSend
          });
        });
      });
    }
  }]);

  return De;
}();

var Re = {
  setItem: function setItem(e, t) {
    U.setStorageSync(e, t);
  },
  getItem: function getItem(e) {
    return U.getStorageSync(e);
  },
  removeItem: function removeItem(e) {
    U.removeStorageSync(e);
  },
  clear: function clear() {
    U.clearStorageSync();
  }
};
var qe = {
  genAdapter: function genAdapter() {
    return {
      root: {},
      reqClass: De,
      localStorage: Re,
      primaryStorage: "local"
    };
  },
  isMatch: function isMatch() {
    return !0;
  },
  runtime: "uni_app"
};
Ce.useAdapters(qe);
var Fe = Ce,
    Le = Fe.init;

function Ne() {
  return {
    token: U.getStorageSync("uni_id_token") || U.getStorageSync("uniIdToken"),
    tokenExpired: U.getStorageSync("uni_id_token_expired")
  };
}

function Me() {
  if (!u || "h5" !== h) return;
  uni.getStorageSync("__LAST_DCLOUD_APPID") !== p && (uni.setStorageSync("__LAST_DCLOUD_APPID", p), console.warn("检测到当前项目与上次运行到此端口的项目不一致，自动清理uni-id保存的token信息（仅开发调试时生效）"), U.removeStorageSync("uni_id_token"), U.removeStorageSync("uniIdToken"), U.removeStorageSync("uni_id_token_expired"));
}

Fe.init = function (e) {
  e.env = e.spaceId;
  var t = Le.call(this, e);
  t.config.provider = "tencent", t.config.spaceId = e.spaceId;
  var n = t.auth;
  return t.auth = function (e) {
    var t = n.call(this, e);
    return ["linkAndRetrieveDataWithTicket", "signInAnonymously", "signOut", "getAccessToken", "getLoginState", "signInWithTicket", "getUserInfo"].forEach(function (e) {
      t[e] = T(t[e]).bind(t);
    }), t;
  }, t.customAuth = t.auth, t;
};

var $e = /*#__PURE__*/function (_C) {
  _inherits($e, _C);

  var _super9 = _createSuper($e);

  function $e() {
    _classCallCheck(this, $e);

    return _super9.apply(this, arguments);
  }

  _createClass($e, [{
    key: "getAccessToken",
    value: function getAccessToken() {
      var _this13 = this;

      return new Promise(function (e, t) {
        var n = "Anonymous_Access_token";
        _this13.setAccessToken(n), e(n);
      });
    }
  }, {
    key: "setupRequest",
    value: function setupRequest(e, t) {
      var n = Object.assign({}, e, {
        spaceId: this.config.spaceId,
        timestamp: Date.now()
      }),
          s = {
        "Content-Type": "application/json"
      };
      "auth" !== t && (n.token = this.accessToken, s["x-basement-token"] = this.accessToken), s["x-serverless-sign"] = O.sign(n, this.config.clientSecret);
      var r = b(),
          o = r.APPID,
          i = r.PLATFORM,
          a = r.DEVICEID,
          c = r.CLIENT_SDK_VERSION;
      s["x-client-platform"] = i, s["x-client-appid"] = o, s["x-client-device-id"] = a, s["x-client-version"] = c;

      var _Ne = Ne(),
          u = _Ne.token;

      return s["x-client-token"] = u, {
        url: this.config.requestUrl,
        method: "POST",
        data: n,
        dataType: "json",
        header: JSON.parse(JSON.stringify(s))
      };
    }
  }, {
    key: "uploadFileToOSS",
    value: function uploadFileToOSS(_ref12) {
      var _this14 = this;

      var e = _ref12.url,
          t = _ref12.formData,
          n = _ref12.name,
          s = _ref12.filePath,
          r = _ref12.fileType,
          o = _ref12.onUploadProgress;
      return new Promise(function (i, a) {
        var c = _this14.adapter.uploadFile({
          url: e,
          formData: t,
          name: n,
          filePath: s,
          fileType: r,
          success: function success(e) {
            e && e.statusCode < 400 ? i(e) : a(new P({
              code: "UPLOAD_FAILED",
              message: "文件上传失败"
            }));
          },
          fail: function fail(e) {
            a(new P({
              code: e.code || "UPLOAD_FAILED",
              message: e.message || e.errMsg || "文件上传失败"
            }));
          }
        });

        "function" == typeof o && c && "function" == typeof c.onProgressUpdate && c.onProgressUpdate(function (e) {
          o({
            loaded: e.totalBytesSent,
            total: e.totalBytesExpectedToSend
          });
        });
      });
    }
  }, {
    key: "uploadFile",
    value: function uploadFile(_ref13) {
      var _this15 = this;

      var e = _ref13.filePath,
          t = _ref13.cloudPath,
          _ref13$fileType = _ref13.fileType,
          n = _ref13$fileType === void 0 ? "image" : _ref13$fileType,
          s = _ref13.onUploadProgress;
      if (!t) throw new P({
        code: "CLOUDPATH_REQUIRED",
        message: "cloudPath不可为空"
      });
      var r;
      return this.getOSSUploadOptionsFromPath({
        cloudPath: t
      }).then(function (t) {
        var _t$result = t.result,
            o = _t$result.url,
            i = _t$result.formData,
            a = _t$result.name,
            c = _t$result.fileUrl;
        r = c;
        var u = {
          url: o,
          formData: i,
          name: a,
          filePath: e,
          fileType: n
        };
        return _this15.uploadFileToOSS(Object.assign({}, u, {
          onUploadProgress: s
        }));
      }).then(function () {
        return _this15.reportOSSUpload({
          cloudPath: t
        });
      }).then(function (t) {
        return new Promise(function (n, s) {
          t.success ? n({
            success: !0,
            filePath: e,
            fileID: r
          }) : s(new P({
            code: "UPLOAD_FAILED",
            message: "文件上传失败"
          }));
        });
      });
    }
  }]);

  return $e;
}(C);

var je = {
  init: function init(e) {
    var t = new $e(e),
        n = {
      signInAnonymously: function signInAnonymously() {
        return t.authorize();
      },
      getLoginState: function getLoginState() {
        return Promise.resolve(!1);
      }
    };
    return t.auth = function () {
      return n;
    }, t.customAuth = t.auth, t;
  }
};
var Ke;

function Be(_ref14) {
  var e = _ref14.data;
  Ke || (Ke = b());
  var t = JSON.parse(JSON.stringify(e || {}));

  if (Object.assign(t, {
    clientInfo: Ke
  }), !t.uniIdToken) {
    var _Ne2 = Ne(),
        _e16 = _Ne2.token;

    _e16 && (t.uniIdToken = _e16);
  }

  return t;
}

function He(_ref15) {
  var _this16 = this;

  var e = _ref15.name,
      t = _ref15.data;
  var n = this.localAddress,
      s = this.localPort,
      r = {
    aliyun: "aliyun",
    tencent: "tcb"
  }[this.config.provider],
      o = this.config.spaceId,
      i = "http://".concat(n, ":").concat(s, "/system/check-function"),
      a = "http://".concat(n, ":").concat(s, "/cloudfunctions/").concat(e);
  return new Promise(function (t, n) {
    U.request({
      method: "POST",
      url: i,
      data: {
        name: e,
        platform: h,
        provider: r,
        spaceId: o
      },
      timeout: 3e3,
      success: function success(e) {
        t(e);
      },
      fail: function fail() {
        t({
          data: {
            code: "NETWORK_ERROR",
            message: "连接本地调试服务失败，请检查客户端是否和主机在同一局域网下，自动切换为已部署的云函数。"
          }
        });
      }
    });
  }).then(function () {
    var _ref16 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
        e = _ref16.data;

    var _ref17 = e || {},
        t = _ref17.code,
        n = _ref17.message;

    return {
      code: 0 === t ? 0 : t || "SYS_ERR",
      message: n || "SYS_ERR"
    };
  }).then(function (_ref18) {
    var n = _ref18.code,
        s = _ref18.message;

    if (0 !== n) {
      switch (n) {
        case "MODULE_ENCRYPTED":
          console.error("\u6B64\u4E91\u51FD\u6570\uFF08".concat(e, "\uFF09\u4F9D\u8D56\u52A0\u5BC6\u516C\u5171\u6A21\u5757\u4E0D\u53EF\u672C\u5730\u8C03\u8BD5\uFF0C\u81EA\u52A8\u5207\u6362\u4E3A\u4E91\u7AEF\u5DF2\u90E8\u7F72\u7684\u4E91\u51FD\u6570"));
          break;

        case "FUNCTION_ENCRYPTED":
          console.error("\u6B64\u4E91\u51FD\u6570\uFF08".concat(e, "\uFF09\u5DF2\u52A0\u5BC6\u4E0D\u53EF\u672C\u5730\u8C03\u8BD5\uFF0C\u81EA\u52A8\u5207\u6362\u4E3A\u4E91\u7AEF\u5DF2\u90E8\u7F72\u7684\u4E91\u51FD\u6570"));
          break;

        case "ACTION_ENCRYPTED":
          console.error(s || "需要访问加密的uni-clientDB-action，自动切换为云端环境");
          break;

        case "NETWORK_ERROR":
          {
            var _e17 = "连接本地调试服务失败，请检查客户端是否和主机在同一局域网下";
            throw console.error(_e17), new Error(_e17);
          }

        case "SWITCH_TO_CLOUD":
          break;

        default:
          {
            var _e18 = "\u68C0\u6D4B\u672C\u5730\u8C03\u8BD5\u670D\u52A1\u51FA\u73B0\u9519\u8BEF\uFF1A".concat(s, "\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u73AF\u5883\u6216\u91CD\u542F\u5BA2\u6237\u7AEF\u518D\u8BD5");

            throw console.error(_e18), new Error(_e18);
          }
      }

      return _this16._originCallFunction({
        name: e,
        data: t
      });
    }

    return new Promise(function (e, n) {
      var s = Be.call(_this16, {
        data: t
      });
      U.request({
        method: "POST",
        url: a,
        data: {
          provider: r,
          platform: h,
          param: s
        },
        success: function success() {
          var _ref19 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
              t = _ref19.statusCode,
              s = _ref19.data;

          return !t || t >= 400 ? n(new P({
            code: s.code || "SYS_ERR",
            message: s.message || "request:fail"
          })) : e({
            result: s
          });
        },
        fail: function fail(e) {
          n(new P({
            code: e.code || e.errCode || "SYS_ERR",
            message: e.message || e.errMsg || "request:fail"
          }));
        }
      });
    });
  });
}

var We = [{
  rule: /fc_function_not_found|FUNCTION_NOT_FOUND/,
  content: "，云函数[{functionName}]在云端不存在，请检查此云函数名称是否正确以及该云函数是否已上传到服务空间",
  mode: "append"
}];
var ze = /[\\^$.*+?()[\]{}|]/g,
    Ve = RegExp(ze.source);

function Je(e, t, n) {
  return e.replace(new RegExp((s = t) && Ve.test(s) ? s.replace(ze, "\\$&") : s, "g"), n);
  var s;
}

function Ye(_ref20) {
  var e = _ref20.functionName,
      t = _ref20.result,
      n = _ref20.logPvd;

  if (this.config.useDebugFunction && t && t.requestId) {
    var _s7 = JSON.stringify({
      spaceId: this.config.spaceId,
      functionName: e,
      requestId: t.requestId
    });

    console.log("[".concat(n, "-request]").concat(_s7, "[/").concat(n, "-request]"));
  }
}

function Xe(e) {
  var t = e.callFunction,
      n = function n(_n4) {
    var _this17 = this;

    var s = _n4.name;
    _n4.data = Be.call(e, {
      data: _n4.data
    });
    var r = {
      aliyun: "aliyun",
      tencent: "tcb"
    }[this.config.provider];
    return t.call(this, _n4).then(function (e) {
      return Ye.call(_this17, {
        functionName: s,
        result: e,
        logPvd: r
      }), Promise.resolve(e);
    }, function (e) {
      return Ye.call(_this17, {
        functionName: s,
        result: e,
        logPvd: r
      }), e && e.message && (e.message = function () {
        var _ref21 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
            _ref21$message = _ref21.message,
            e = _ref21$message === void 0 ? "" : _ref21$message,
            _ref21$extraInfo = _ref21.extraInfo,
            t = _ref21$extraInfo === void 0 ? {} : _ref21$extraInfo,
            _ref21$formatter = _ref21.formatter,
            n = _ref21$formatter === void 0 ? [] : _ref21$formatter;

        for (var _s8 = 0; _s8 < n.length; _s8++) {
          var _n$_s = n[_s8],
              _r3 = _n$_s.rule,
              _o2 = _n$_s.content,
              i = _n$_s.mode,
              _a = e.match(_r3);

          if (!_a) continue;
          var _c = _o2;

          for (var _e19 = 1; _e19 < _a.length; _e19++) {
            _c = Je(_c, "{$".concat(_e19, "}"), _a[_e19]);
          }

          for (var _e20 in t) {
            _c = Je(_c, "{".concat(_e20, "}"), t[_e20]);
          }

          switch (i) {
            case "replace":
              return _c;

            case "append":
            default:
              return e + _c;
          }
        }

        return e;
      }({
        message: "[".concat(_n4.name, "]: ").concat(e.message),
        formatter: We,
        extraInfo: {
          functionName: s
        }
      })), Promise.reject(e);
    });
  };

  e.callFunction = function (t) {
    var s;
    return u && e.debugInfo && !e.debugInfo.forceRemote && d ? (e._originCallFunction || (e._originCallFunction = n), s = He.call(this, t)) : s = n.call(this, t), Object.defineProperty(s, "result", {
      get: function get() {
        return console.warn("当前返回结果为Promise类型，不可直接访问其result属性，详情请参考：https://uniapp.dcloud.net.cn/uniCloud/faq?id=promise"), {};
      }
    }), s;
  };
}

var Ge = Symbol("CLIENT_DB_INTERNAL");

function Qe(e, t) {
  return e.then = "DoNotReturnProxyWithAFunctionNamedThen", e._internalType = Ge, e.__ob__ = void 0, new Proxy(e, {
    get: function get(e, n, s) {
      return n in e || "string" != typeof n ? e[n] : t.get(e, n, s);
    }
  });
}

function Ze(e) {
  switch (o(e)) {
    case "array":
      return e.map(function (e) {
        return Ze(e);
      });

    case "object":
      return e._internalType === Ge || Object.keys(e).forEach(function (t) {
        e[t] = Ze(e[t]);
      }), e;

    case "regexp":
      return {
        $regexp: {
          source: e.source,
          flags: e.flags
        }
      };

    case "date":
      return {
        $date: e.toISOString()
      };

    default:
      return e;
  }
}

function et(e) {
  e.database = function (t) {
    if (t && Object.keys(t).length > 0) return e.init(t).database();
    if (this._database) return this._database;
    var n = {};
    var s = {};

    function r(_ref22) {
      var t = _ref22.action,
          r = _ref22.command,
          o = _ref22.multiCommand;
      return S(v("database", "invoke")).then(function () {
        return e.callFunction({
          name: "DCloud-clientDB",
          data: {
            action: t,
            command: r,
            multiCommand: o
          }
        });
      }).then(function (e) {
        var _e$result = e.result,
            t = _e$result.code,
            r = _e$result.message,
            o = _e$result.token,
            i = _e$result.tokenExpired,
            _e$result$systemInfo = _e$result.systemInfo,
            c = _e$result$systemInfo === void 0 ? [] : _e$result$systemInfo;
        if (c) for (var _e21 = 0; _e21 < c.length; _e21++) {
          var _c$_e = c[_e21],
              _t8 = _c$_e.level,
              _n5 = _c$_e.message,
              _s9 = _c$_e.detail,
              _r4 = console["app-plus" === h && "warn" === _t8 ? "error" : _t8] || console.log;

          var _o3 = "[System Info]" + _n5;

          _s9 && (_o3 = "".concat(_o3, "\n\u8BE6\u7EC6\u4FE1\u606F\uFF1A").concat(_s9)), _r4(_o3);
        }

        if (t) {
          var _e22 = new a(r, t);

          return s.error && s.error.forEach(function (t) {
            t(_e22);
          }), Promise.reject(_e22);
        }

        o && i && (!function () {
          var _ref23 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
              e = _ref23.token,
              t = _ref23.tokenExpired;

          e && U.setStorageSync("uni_id_token", e), t && U.setStorageSync("uni_id_token_expired", t);
        }({
          token: o,
          tokenExpired: i
        }), n.refreshToken && n.refreshToken.forEach(function (e) {
          e({
            token: o,
            tokenExpired: i
          });
        }), s.refreshToken && s.refreshToken.forEach(function (e) {
          e({
            token: o,
            tokenExpired: i
          });
        }));
        var u = e.result.affectedDocs;
        return "number" == typeof u && Object.defineProperty(e.result, "affectedDocs", {
          get: function get() {
            return console.warn("affectedDocs不再推荐使用，请使用inserted/deleted/updated/data.length替代"), u;
          }
        }), S(v("database", "success"), e).then(function () {
          return S(v("database", "complete"), e);
        }).then(function () {
          return Promise.resolve(e);
        });
      }, function (e) {
        var t = new a(e.message, e.code || "SYSTEM_ERROR");
        return s.error && s.error.forEach(function (e) {
          e(t);
        }), /fc_function_not_found|FUNCTION_NOT_FOUND/g.test(e.message) && console.warn("clientDB未初始化，请在web控制台保存一次schema以开启clientDB"), S(v("database", "fail"), e).then(function () {
          return S(v("database", "complete"), e);
        }).then(function () {
          return Promise.reject(e);
        });
      });
    }

    this.isDefault && (s = m("_globalUniCloudDatabaseCallback"));

    var o = /*#__PURE__*/function () {
      function o(e, t) {
        _classCallCheck(this, o);

        this.content = e, this.prevStage = t, this.udb = null;
      }

      _createClass(o, [{
        key: "toJSON",
        value: function toJSON() {
          var e = this;
          var t = [e.content];

          for (; e.prevStage;) {
            e = e.prevStage, t.push(e.content);
          }

          return {
            $db: t.reverse().map(function (e) {
              return {
                $method: e.$method,
                $param: Ze(e.$param)
              };
            })
          };
        }
      }, {
        key: "getAction",
        value: function getAction() {
          var e = this.toJSON().$db.find(function (e) {
            return "action" === e.$method;
          });
          return e && e.$param && e.$param[0];
        }
      }, {
        key: "getCommand",
        value: function getCommand() {
          return {
            $db: this.toJSON().$db.filter(function (e) {
              return "action" !== e.$method;
            })
          };
        }
      }, {
        key: "useAggregate",
        get: function get() {
          var e = this,
              t = !1;

          for (; e.prevStage;) {
            e = e.prevStage;
            var _n6 = e.content.$method;

            if ("aggregate" === _n6 || "pipeline" === _n6) {
              t = !0;
              break;
            }
          }

          return t;
        }
      }, {
        key: "count",
        get: function get() {
          if (!this.useAggregate) return function () {
            return this._send("count", Array.from(arguments));
          };
          var e = this;
          return function () {
            return u({
              $method: "count",
              $param: Ze(Array.from(arguments))
            }, e);
          };
        }
      }, {
        key: "get",
        value: function get() {
          return this._send("get", Array.from(arguments));
        }
      }, {
        key: "add",
        value: function add() {
          return this._send("add", Array.from(arguments));
        }
      }, {
        key: "remove",
        value: function remove() {
          return this._send("remove", Array.from(arguments));
        }
      }, {
        key: "update",
        value: function update() {
          return this._send("update", Array.from(arguments));
        }
      }, {
        key: "end",
        value: function end() {
          return this._send("end", Array.from(arguments));
        }
      }, {
        key: "set",
        value: function set() {
          throw new Error("clientDB禁止使用set方法");
        }
      }, {
        key: "multiSend",
        get: function get() {}
      }, {
        key: "_send",
        value: function _send(e, t) {
          var n = this.getAction(),
              s = this.getCommand();
          return s.$db.push({
            $method: e,
            $param: Ze(t)
          }), r({
            action: n,
            command: s
          });
        }
      }]);

      return o;
    }();

    var i = ["db.Geo", "db.command", "command.aggregate"];

    function c(e, t) {
      return i.indexOf("".concat(e, ".").concat(t)) > -1;
    }

    function u(e, t) {
      return Qe(new o(e, t), {
        get: function get(e, t) {
          var n = "db";
          return e && e.content && (n = e.content.$method), c(n, t) ? u({
            $method: t
          }, e) : function () {
            return u({
              $method: t,
              $param: Ze(Array.from(arguments))
            }, e);
          };
        }
      });
    }

    function l(_ref24) {
      var e = _ref24.path,
          t = _ref24.method;
      return /*#__PURE__*/function () {
        function _class2() {
          _classCallCheck(this, _class2);

          this.param = Array.from(arguments);
        }

        _createClass(_class2, [{
          key: "toJSON",
          value: function toJSON() {
            return {
              $newDb: [].concat(_toConsumableArray(e.map(function (e) {
                return {
                  $method: e
                };
              })), [{
                $method: t,
                $param: this.param
              }])
            };
          }
        }]);

        return _class2;
      }();
    }

    var d = {
      auth: {
        on: function on(e, t) {
          n[e] = n[e] || [], n[e].indexOf(t) > -1 || n[e].push(t);
        },
        off: function off(e, t) {
          n[e] = n[e] || [];
          var s = n[e].indexOf(t);
          -1 !== s && n[e].splice(s, 1);
        }
      },
      on: function on(e, t) {
        s[e] = s[e] || [], s[e].indexOf(t) > -1 || s[e].push(t);
      },
      off: function off(e, t) {
        s[e] = s[e] || [];
        var n = s[e].indexOf(t);
        -1 !== n && s[e].splice(n, 1);
      },
      env: Qe({}, {
        get: function get(e, t) {
          return {
            $env: t
          };
        }
      }),
      Geo: Qe({}, {
        get: function get(e, t) {
          return l({
            path: ["Geo"],
            method: t
          });
        }
      }),
      getCloudEnv: function getCloudEnv(e) {
        if ("string" != typeof e || !e.trim()) throw new Error("getCloudEnv参数错误");
        return {
          $env: e.replace("$cloudEnv_", "")
        };
      },
      multiSend: function multiSend() {
        var e = Array.from(arguments);
        return r({
          multiCommand: e.map(function (e) {
            var t = e.getAction(),
                n = e.getCommand();
            if ("getTemp" !== n.$db[n.$db.length - 1].$method) throw new Error("multiSend只支持子命令内使用getTemp");
            return {
              action: t,
              command: n
            };
          })
        }).then(function (t) {
          for (var _n7 = 0; _n7 < e.length; _n7++) {
            var _s10 = e[_n7];
            _s10.udb && "function" == typeof _s10.udb.setResult && _s10.udb.setResult(t.result.dataList[_n7]);
          }

          return Promise.resolve(t);
        }, function (t) {
          for (var _n8 = 0; _n8 < e.length; _n8++) {
            var _s11 = e[_n8];
            _s11.udb && "function" == typeof _s11.udb.setResult && _s11.udb.setResult(t);
          }

          return Promise.reject(t);
        });
      },

      get serverDate() {
        return l({
          path: [],
          method: "serverDate"
        });
      },

      get RegExp() {
        return l({
          path: [],
          method: "RegExp"
        });
      }

    },
        f = Qe(d, {
      get: function get(e, t) {
        return c("db", t) ? u({
          $method: t
        }) : function () {
          return u({
            $method: t,
            $param: Ze(Array.from(arguments))
          });
        };
      }
    });
    return this._database = f, f;
  };
}

var tt;
var nt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
    st = /^(?:[A-Za-z\d+/]{4})*?(?:[A-Za-z\d+/]{2}(?:==)?|[A-Za-z\d+/]{3}=?)?$/;

function rt() {
  var e = Ne().token || "",
      t = e.split(".");
  if (!e || 3 !== t.length) return {
    uid: null,
    role: [],
    permission: [],
    tokenExpired: 0
  };
  var n;

  try {
    n = JSON.parse((s = t[1], decodeURIComponent(tt(s).split("").map(function (e) {
      return "%" + ("00" + e.charCodeAt(0).toString(16)).slice(-2);
    }).join(""))));
  } catch (e) {
    throw new Error("获取当前用户信息出错，详细错误信息为：" + e.message);
  }

  var s;
  return n.tokenExpired = 1e3 * n.exp, delete n.exp, delete n.iat, n;
}

tt = "function" != typeof atob ? function (e) {
  if (e = String(e).replace(/[\t\n\f\r ]+/g, ""), !st.test(e)) throw new Error("Failed to execute 'atob' on 'Window': The string to be decoded is not correctly encoded.");
  var t;
  e += "==".slice(2 - (3 & e.length));

  for (var n, s, r = "", o = 0; o < e.length;) {
    t = nt.indexOf(e.charAt(o++)) << 18 | nt.indexOf(e.charAt(o++)) << 12 | (n = nt.indexOf(e.charAt(o++))) << 6 | (s = nt.indexOf(e.charAt(o++))), r += 64 === n ? String.fromCharCode(t >> 16 & 255) : 64 === s ? String.fromCharCode(t >> 16 & 255, t >> 8 & 255) : String.fromCharCode(t >> 16 & 255, t >> 8 & 255, 255 & t);
  }

  return r;
} : atob;
var ot = t(n(function (e, t) {
  Object.defineProperty(t, "__esModule", {
    value: !0
  });
  var n = "chooseAndUploadFile:ok",
      s = "chooseAndUploadFile:fail";

  function r(e, t) {
    return e.tempFiles.forEach(function (e, n) {
      e.name || (e.name = e.path.substring(e.path.lastIndexOf("/") + 1)), t && (e.fileType = t), e.cloudPath = Date.now() + "_" + n + e.name.substring(e.name.lastIndexOf("."));
    }), e.tempFilePaths || (e.tempFilePaths = e.tempFiles.map(function (e) {
      return e.path;
    })), e;
  }

  function o(e, t, _ref25) {
    var s = _ref25.onChooseFile,
        r = _ref25.onUploadProgress;
    return t.then(function (e) {
      if (s) {
        var _t9 = s(e);

        if (void 0 !== _t9) return Promise.resolve(_t9).then(function (t) {
          return void 0 === t ? e : t;
        });
      }

      return e;
    }).then(function (t) {
      return !1 === t ? {
        errMsg: n,
        tempFilePaths: [],
        tempFiles: []
      } : function (e, t) {
        var s = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 5;
        var r = arguments.length > 3 ? arguments[3] : undefined;
        (t = Object.assign({}, t)).errMsg = n;
        var o = t.tempFiles,
            i = o.length;
        var a = 0;
        return new Promise(function (n) {
          for (; a < s;) {
            c();
          }

          function c() {
            var s = a++;
            if (s >= i) return void (!o.find(function (e) {
              return !e.url && !e.errMsg;
            }) && n(t));
            var u = o[s];
            e.uploadFile({
              filePath: u.path,
              cloudPath: u.cloudPath,
              fileType: u.fileType,
              onUploadProgress: function onUploadProgress(e) {
                e.index = s, e.tempFile = u, e.tempFilePath = u.path, r && r(e);
              }
            }).then(function (e) {
              u.url = e.fileID, s < i && c();
            }).catch(function (e) {
              u.errMsg = e.errMsg || e.message, s < i && c();
            });
          }
        });
      }(e, t, 5, r);
    });
  }

  t.initChooseAndUploadFile = function (e) {
    return function () {
      var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {
        type: "all"
      };
      return "image" === t.type ? o(e, function (e) {
        var t = e.count,
            n = e.sizeType,
            _e$sourceType = e.sourceType,
            o = _e$sourceType === void 0 ? ["album", "camera"] : _e$sourceType,
            i = e.extension;
        return new Promise(function (e, a) {
          uni.chooseImage({
            count: t,
            sizeType: n,
            sourceType: o,
            extension: i,
            success: function success(t) {
              e(r(t, "image"));
            },
            fail: function fail(e) {
              a({
                errMsg: e.errMsg.replace("chooseImage:fail", s)
              });
            }
          });
        });
      }(t), t) : "video" === t.type ? o(e, function (e) {
        var t = e.camera,
            n = e.compressed,
            o = e.maxDuration,
            _e$sourceType2 = e.sourceType,
            i = _e$sourceType2 === void 0 ? ["album", "camera"] : _e$sourceType2,
            a = e.extension;
        return new Promise(function (e, c) {
          uni.chooseVideo({
            camera: t,
            compressed: n,
            maxDuration: o,
            sourceType: i,
            extension: a,
            success: function success(t) {
              var n = t.tempFilePath,
                  s = t.duration,
                  o = t.size,
                  i = t.height,
                  a = t.width;
              e(r({
                errMsg: "chooseVideo:ok",
                tempFilePaths: [n],
                tempFiles: [{
                  name: t.tempFile && t.tempFile.name || "",
                  path: n,
                  size: o,
                  type: t.tempFile && t.tempFile.type || "",
                  width: a,
                  height: i,
                  duration: s,
                  fileType: "video",
                  cloudPath: ""
                }]
              }, "video"));
            },
            fail: function fail(e) {
              c({
                errMsg: e.errMsg.replace("chooseVideo:fail", s)
              });
            }
          });
        });
      }(t), t) : o(e, function (e) {
        var t = e.count,
            n = e.extension;
        return new Promise(function (e, o) {
          var i = uni.chooseFile;
          if ("undefined" != typeof wx && "function" == typeof wx.chooseMessageFile && (i = wx.chooseMessageFile), "function" != typeof i) return o({
            errMsg: s + " 请指定 type 类型，该平台仅支持选择 image 或 video。"
          });
          i({
            type: "all",
            count: t,
            extension: n,
            success: function success(t) {
              e(r(t));
            },
            fail: function fail(e) {
              o({
                errMsg: e.errMsg.replace("chooseFile:fail", s)
              });
            }
          });
        });
      }(t), t);
    };
  };
}));
var it = "manual";

function at(e) {
  return {
    props: {
      localdata: {
        type: Array,
        default: function _default() {
          return [];
        }
      },
      options: {
        type: [Object, Array],
        default: function _default() {
          return {};
        }
      },
      spaceInfo: {
        type: Object,
        default: function _default() {
          return {};
        }
      },
      collection: {
        type: [String, Array],
        default: ""
      },
      action: {
        type: String,
        default: ""
      },
      field: {
        type: String,
        default: ""
      },
      orderby: {
        type: String,
        default: ""
      },
      where: {
        type: [String, Object],
        default: ""
      },
      pageData: {
        type: String,
        default: "add"
      },
      pageCurrent: {
        type: Number,
        default: 1
      },
      pageSize: {
        type: Number,
        default: 20
      },
      getcount: {
        type: [Boolean, String],
        default: !1
      },
      gettree: {
        type: [Boolean, String],
        default: !1
      },
      gettreepath: {
        type: [Boolean, String],
        default: !1
      },
      startwith: {
        type: String,
        default: ""
      },
      limitlevel: {
        type: Number,
        default: 10
      },
      groupby: {
        type: String,
        default: ""
      },
      groupField: {
        type: String,
        default: ""
      },
      distinct: {
        type: [Boolean, String],
        default: !1
      },
      foreignKey: {
        type: String,
        default: ""
      },
      loadtime: {
        type: String,
        default: "auto"
      },
      manual: {
        type: Boolean,
        default: !1
      }
    },
    data: function data() {
      return {
        mixinDatacomLoading: !1,
        mixinDatacomHasMore: !1,
        mixinDatacomResData: [],
        mixinDatacomErrorMessage: "",
        mixinDatacomPage: {}
      };
    },
    created: function created() {
      var _this18 = this;

      this.mixinDatacomPage = {
        current: this.pageCurrent,
        size: this.pageSize,
        count: 0
      }, this.$watch(function () {
        var e = [];
        return ["pageCurrent", "pageSize", "localdata", "collection", "action", "field", "orderby", "where", "getont", "getcount", "gettree", "groupby", "groupField", "distinct"].forEach(function (t) {
          e.push(_this18[t]);
        }), e;
      }, function (e, t) {
        if (_this18.loadtime === it) return;
        var n = !1;
        var s = [];

        for (var _r5 = 2; _r5 < e.length; _r5++) {
          e[_r5] !== t[_r5] && (s.push(e[_r5]), n = !0);
        }

        e[0] !== t[0] && (_this18.mixinDatacomPage.current = _this18.pageCurrent), _this18.mixinDatacomPage.size = _this18.pageSize, _this18.onMixinDatacomPropsChange(n, s);
      });
    },
    methods: {
      onMixinDatacomPropsChange: function onMixinDatacomPropsChange(e, t) {},
      mixinDatacomEasyGet: function mixinDatacomEasyGet() {
        var _this19 = this;

        var _ref26 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
            _ref26$getone = _ref26.getone,
            e = _ref26$getone === void 0 ? !1 : _ref26$getone,
            t = _ref26.success,
            n = _ref26.fail;

        this.mixinDatacomLoading || (this.mixinDatacomLoading = !0, this.mixinDatacomErrorMessage = "", this.mixinDatacomGet().then(function (n) {
          _this19.mixinDatacomLoading = !1;
          var _n$result = n.result,
              s = _n$result.data,
              r = _n$result.count;
          _this19.getcount && (_this19.mixinDatacomPage.count = r), _this19.mixinDatacomHasMore = s.length < _this19.pageSize;
          var o = e ? s.length ? s[0] : void 0 : s;
          _this19.mixinDatacomResData = o, t && t(o);
        }).catch(function (e) {
          _this19.mixinDatacomLoading = !1, _this19.mixinDatacomErrorMessage = e, n && n(e);
        }));
      },
      mixinDatacomGet: function mixinDatacomGet() {
        var _n9;

        var t = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
        var n = e.database(this.spaceInfo);
        var s = t.action || this.action;
        s && (n = n.action(s));
        var r = t.collection || this.collection;
        n = Array.isArray(r) ? (_n9 = n).collection.apply(_n9, _toConsumableArray(r)) : n.collection(r);
        var o = t.where || this.where;
        o && Object.keys(o).length && (n = n.where(o));
        var i = t.field || this.field;
        i && (n = n.field(i));
        var a = t.foreignKey || this.foreignKey;
        a && (n = n.foreignKey(a));
        var c = t.groupby || this.groupby;
        c && (n = n.groupBy(c));
        var u = t.groupField || this.groupField;
        u && (n = n.groupField(u));
        !0 === (void 0 !== t.distinct ? t.distinct : this.distinct) && (n = n.distinct());
        var h = t.orderby || this.orderby;
        h && (n = n.orderBy(h));
        var l = void 0 !== t.pageCurrent ? t.pageCurrent : this.mixinDatacomPage.current,
            d = void 0 !== t.pageSize ? t.pageSize : this.mixinDatacomPage.size,
            f = void 0 !== t.getcount ? t.getcount : this.getcount,
            p = void 0 !== t.gettree ? t.gettree : this.gettree,
            g = void 0 !== t.gettreepath ? t.gettreepath : this.gettreepath,
            m = {
          getCount: f
        },
            y = {
          limitLevel: void 0 !== t.limitlevel ? t.limitlevel : this.limitlevel,
          startWith: void 0 !== t.startwith ? t.startwith : this.startwith
        };
        return p && (m.getTree = y), g && (m.getTreePath = y), n = n.skip(d * (l - 1)).limit(d).get(m), n;
      }
    }
  };
}

function ct(_x30, _x31) {
  return _ct.apply(this, arguments);
}

function _ct() {
  _ct = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee32(e, t) {
    var n, _e25, s;

    return _regenerator.default.wrap(function _callee32$(_context32) {
      while (1) {
        switch (_context32.prev = _context32.next) {
          case 0:
            n = "http://".concat(e, ":").concat(t, "/system/ping");
            _context32.prev = 1;
            _context32.next = 4;
            return s = {
              url: n,
              timeout: 500
            }, new Promise(function (e, t) {
              U.request(_objectSpread(_objectSpread({}, s), {}, {
                success: function success(t) {
                  e(t);
                },
                fail: function fail(e) {
                  t(e);
                }
              }));
            });

          case 4:
            _e25 = _context32.sent;
            return _context32.abrupt("return", !(!_e25.data || 0 !== _e25.data.code));

          case 8:
            _context32.prev = 8;
            _context32.t0 = _context32["catch"](1);
            return _context32.abrupt("return", !1);

          case 11:
          case "end":
            return _context32.stop();
        }
      }
    }, _callee32, null, [[1, 8]]);
  }));
  return _ct.apply(this, arguments);
}

var ut = new ( /*#__PURE__*/function () {
  function _class3() {
    _classCallCheck(this, _class3);
  }

  _createClass(_class3, [{
    key: "init",
    value: function init(e) {
      var t = {};
      var n = !1 !== e.debugFunction && u && ("h5" === h && navigator.userAgent.indexOf("HBuilderX") > 0 || "app-plus" === h);

      switch (e.provider) {
        case "tencent":
          t = Fe.init(Object.assign(e, {
            useDebugFunction: n
          }));
          break;

        case "aliyun":
          t = x.init(Object.assign(e, {
            useDebugFunction: n
          }));
          break;

        case "private":
          t = je.init(Object.assign(e, {
            useDebugFunction: n
          }));
          break;

        default:
          throw new Error("未提供正确的provider参数");
      }

      var s = l;
      u && s && !s.code && (t.debugInfo = s);
      var r = Promise.resolve();
      var o;
      o = 1, r = new Promise(function (e, t) {
        setTimeout(function () {
          e();
        }, o);
      }), t.isReady = !1, t.isDefault = !1;
      var i = t.auth();
      t.initUniCloud = r.then(function () {
        return i.getLoginState();
      }).then(function (e) {
        return e ? Promise.resolve() : i.signInAnonymously();
      }).then(function () {
        if (!u) return Promise.resolve();

        if (u && t.debugInfo) {
          var _t$debugInfo = t.debugInfo,
              _e23 = _t$debugInfo.address,
              _n10 = _t$debugInfo.servePort;
          return function () {
            var _ref27 = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee31(e, t) {
              var n, _s12, _r6;

              return _regenerator.default.wrap(function _callee31$(_context31) {
                while (1) {
                  switch (_context31.prev = _context31.next) {
                    case 0:
                      _s12 = 0;

                    case 1:
                      if (!(_s12 < e.length)) {
                        _context31.next = 11;
                        break;
                      }

                      _r6 = e[_s12];
                      _context31.next = 5;
                      return ct(_r6, t);

                    case 5:
                      if (!_context31.sent) {
                        _context31.next = 8;
                        break;
                      }

                      n = _r6;
                      return _context31.abrupt("break", 11);

                    case 8:
                      _s12++;
                      _context31.next = 1;
                      break;

                    case 11:
                      return _context31.abrupt("return", {
                        address: n,
                        port: t
                      });

                    case 12:
                    case "end":
                      return _context31.stop();
                  }
                }
              }, _callee31);
            }));

            return function (_x32, _x33) {
              return _ref27.apply(this, arguments);
            };
          }()(_e23, _n10);
        }
      }).then(function () {
        var _ref28 = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
            e = _ref28.address,
            n = _ref28.port;

        if (!u) return Promise.resolve();
        if (e) t.localAddress = e, t.localPort = n;else if (t.debugInfo) {
          var _e24 = console["app-plus" === h ? "error" : "warn"];
          var _n11 = "";
          "remote" === t.debugInfo.initialLaunchType ? (t.debugInfo.forceRemote = !0, _n11 = "当前客户端和HBuilderX不在同一局域网下（或其他网络原因无法连接HBuilderX），uniCloud本地调试服务不对当前客户端生效。\n- 如果不使用uniCloud本地调试服务，请直接忽略此信息。\n- 如需使用uniCloud本地调试服务，请将客户端与主机连接到同一局域网下并重新运行到客户端。\n- 如果在HBuilderX开启的状态下切换过网络环境，请重启HBuilderX后再试\n- 检查系统防火墙是否拦截了HBuilderX自带的nodejs") : _n11 = "无法连接uniCloud本地调试服务，请检查当前客户端是否与主机在同一局域网下。\n- 如需使用uniCloud本地调试服务，请将客户端与主机连接到同一局域网下并重新运行到客户端。\n- 如果在HBuilderX开启的状态下切换过网络环境，请重启HBuilderX后再试\n- 检查系统防火墙是否拦截了HBuilderX自带的nodejs", "h5" === h && (_n11 += "\n- 部分浏览器开启节流模式之后访问本地地址受限，请检查是否启用了节流模式"), _e24(_n11);
        }
      }).then(function () {
        Me(), t.isReady = !0;
      }), Xe(t), function (e) {
        var t = e.uploadFile;

        e.uploadFile = function (e) {
          var _this20 = this;

          var n;
          return n = this.isReady ? Promise.resolve() : this.initUniCloud, n.then(function () {
            return t.call(_this20, e);
          });
        };
      }(t), et(t), function (e) {
        e.getCurrentUserInfo = rt, e.chooseAndUploadFile = ot.initChooseAndUploadFile(e), Object.assign(e, {
          get mixinDatacom() {
            return at(e);
          }

        });
      }(t);
      return ["callFunction", "uploadFile", "deleteFile", "getTempFileURL", "downloadFile", "chooseAndUploadFile"].forEach(function (e) {
        t[e] && (t[e] = T(t[e], e));
      }), t.init = this.init, t;
    }
  }]);

  return _class3;
}())();

(function () {
  {
    var e = d;
    var t = {};
    if (1 === e.length) t = e[0], ut = ut.init(t), ut.isDefault = !0;else {
      var _t10 = ["auth", "callFunction", "uploadFile", "deleteFile", "getTempFileURL", "downloadFile", "database", "getCurrentUSerInfo"];

      var _n12;

      _n12 = e && e.length > 0 ? "应用有多个服务空间，请通过uniCloud.init方法指定要使用的服务空间" : f ? "应用未关联服务空间，请在uniCloud目录右键关联服务空间" : "uni-app cli项目内使用uniCloud需要使用HBuilderX的运行菜单运行项目，且需要在uniCloud目录关联服务空间", _t10.forEach(function (e) {
        ut[e] = function () {
          return console.error(_n12), Promise.reject(new P({
            code: "SYS_ERR",
            message: _n12
          }));
        };
      });
    }
    Object.assign(ut, {
      get mixinDatacom() {
        return at(ut);
      }

    }), ut.addInterceptor = w, ut.removeInterceptor = k, u && "h5" === h && (window.uniCloud = ut);
  }
})();

var ht = ut;
var _default2 = ht;
exports.default = _default2;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./../../../../../webpack/buildin/global.js */ 2), __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 335:
/*!****************************************!*\
  !*** ./src/pages.json?{"type":"stat"} ***!
  \****************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _default = {
  "appid": "uniappfirst"
};
exports.default = _default;

/***/ }),

/***/ 336:
/*!*************************************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-ui/lib/uni-file-picker/choose-and-upload-file.js ***!
  \*************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni, uniCloud) {

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.chooseAndUploadFile = chooseAndUploadFile;
exports.uploadCloudFiles = uploadCloudFiles;
var ERR_MSG_OK = 'chooseAndUploadFile:ok';
var ERR_MSG_FAIL = 'chooseAndUploadFile:fail';

function chooseImage(opts) {
  var count = opts.count,
      _opts$sizeType = opts.sizeType,
      sizeType = _opts$sizeType === void 0 ? ['original', 'compressed'] : _opts$sizeType,
      sourceType = opts.sourceType,
      extension = opts.extension;
  return new Promise(function (resolve, reject) {
    uni.chooseImage({
      count: count,
      sizeType: sizeType,
      sourceType: sourceType,
      extension: extension,
      success: function success(res) {
        resolve(normalizeChooseAndUploadFileRes(res, 'image'));
      },
      fail: function fail(res) {
        reject({
          errMsg: res.errMsg.replace('chooseImage:fail', ERR_MSG_FAIL)
        });
      }
    });
  });
}

function chooseVideo(opts) {
  var camera = opts.camera,
      compressed = opts.compressed,
      maxDuration = opts.maxDuration,
      sourceType = opts.sourceType,
      extension = opts.extension;
  return new Promise(function (resolve, reject) {
    uni.chooseVideo({
      camera: camera,
      compressed: compressed,
      maxDuration: maxDuration,
      sourceType: sourceType,
      extension: extension,
      success: function success(res) {
        var tempFilePath = res.tempFilePath,
            duration = res.duration,
            size = res.size,
            height = res.height,
            width = res.width;
        resolve(normalizeChooseAndUploadFileRes({
          errMsg: 'chooseVideo:ok',
          tempFilePaths: [tempFilePath],
          tempFiles: [{
            name: res.tempFile && res.tempFile.name || '',
            path: tempFilePath,
            size: size,
            type: res.tempFile && res.tempFile.type || '',
            width: width,
            height: height,
            duration: duration,
            fileType: 'video',
            cloudPath: ''
          }]
        }, 'video'));
      },
      fail: function fail(res) {
        reject({
          errMsg: res.errMsg.replace('chooseVideo:fail', ERR_MSG_FAIL)
        });
      }
    });
  });
}

function chooseAll(opts) {
  var count = opts.count,
      extension = opts.extension;
  return new Promise(function (resolve, reject) {
    var chooseFile = uni.chooseFile;

    if (typeof wx !== 'undefined' && typeof wx.chooseMessageFile === 'function') {
      chooseFile = wx.chooseMessageFile;
    }

    if (typeof chooseFile !== 'function') {
      return reject({
        errMsg: ERR_MSG_FAIL + ' 请指定 type 类型，该平台仅支持选择 image 或 video。'
      });
    }

    chooseFile({
      type: 'all',
      count: count,
      extension: extension,
      success: function success(res) {
        resolve(normalizeChooseAndUploadFileRes(res));
      },
      fail: function fail(res) {
        reject({
          errMsg: res.errMsg.replace('chooseFile:fail', ERR_MSG_FAIL)
        });
      }
    });
  });
}

function normalizeChooseAndUploadFileRes(res, fileType) {
  res.tempFiles.forEach(function (item, index) {
    if (!item.name) {
      item.name = item.path.substring(item.path.lastIndexOf('/') + 1);
    }

    if (fileType) {
      item.fileType = fileType;
    }

    item.cloudPath = Date.now() + '_' + index + item.name.substring(item.name.lastIndexOf('.'));
  });

  if (!res.tempFilePaths) {
    res.tempFilePaths = res.tempFiles.map(function (file) {
      return file.path;
    });
  }

  return res;
}

function uploadCloudFiles(files) {
  var max = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 5;

  var _onUploadProgress = arguments.length > 2 ? arguments[2] : undefined;

  files = JSON.parse(JSON.stringify(files));
  var len = files.length;
  var count = 0;
  var self = this;
  return new Promise(function (resolve) {
    while (count < max) {
      next();
    }

    function next() {
      var cur = count++;

      if (cur >= len) {
        !files.find(function (item) {
          return !item.url && !item.errMsg;
        }) && resolve(files);
        return;
      }

      var fileItem = files[cur];
      var index = self.files.findIndex(function (v) {
        return v.uuid === fileItem.uuid;
      });
      fileItem.url = '';
      delete fileItem.errMsg;
      uniCloud.uploadFile({
        filePath: fileItem.path,
        cloudPath: fileItem.cloudPath,
        fileType: fileItem.fileType,
        onUploadProgress: function onUploadProgress(res) {
          res.index = index;
          _onUploadProgress && _onUploadProgress(res);
        }
      }).then(function (res) {
        fileItem.url = res.fileID;
        fileItem.index = index;

        if (cur < len) {
          next();
        }
      }).catch(function (res) {
        fileItem.errMsg = res.errMsg || res.message;
        fileItem.index = index;

        if (cur < len) {
          next();
        }
      });
    }
  });
}

function uploadFiles(choosePromise, _ref) {
  var onChooseFile = _ref.onChooseFile,
      onUploadProgress = _ref.onUploadProgress;
  return choosePromise.then(function (res) {
    if (onChooseFile) {
      var customChooseRes = onChooseFile(res);

      if (typeof customChooseRes !== 'undefined') {
        return Promise.resolve(customChooseRes).then(function (chooseRes) {
          return typeof chooseRes === 'undefined' ? res : chooseRes;
        });
      }
    }

    return res;
  }).then(function (res) {
    if (res === false) {
      return {
        errMsg: ERR_MSG_OK,
        tempFilePaths: [],
        tempFiles: []
      };
    }

    return res;
  });
}

function chooseAndUploadFile() {
  var opts = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {
    type: 'all'
  };

  if (opts.type === 'image') {
    return uploadFiles(chooseImage(opts), opts);
  } else if (opts.type === 'video') {
    return uploadFiles(chooseVideo(opts), opts);
  }

  return uploadFiles(chooseAll(opts), opts);
}
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/uni-cloud/dist/index.js */ 334)["default"]))

/***/ }),

/***/ 337:
/*!********************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-ui/lib/uni-file-picker/utils.js ***!
  \********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.get_files_and_is_max = exports.get_file_info = exports.get_file_ext = exports.get_file_data = exports.get_extname = void 0;

var _regenerator = _interopRequireDefault(__webpack_require__(/*! ./node_modules/@babel/runtime/regenerator */ 19));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

/**
 * 获取文件名和后缀
 * @param {String} name
 */
var get_file_ext = function get_file_ext(name) {
  var last_len = name.lastIndexOf('.');
  var len = name.length;
  return {
    name: name.substring(0, last_len),
    ext: name.substring(last_len + 1, len)
  };
};
/**
 * 获取扩展名
 * @param {Array} fileExtname
 */


exports.get_file_ext = get_file_ext;

var get_extname = function get_extname(fileExtname) {
  if (!Array.isArray(fileExtname)) {
    var extname = fileExtname.replace(/(\[|\])/g, '');
    return extname.split(',');
  } else {
    return fileExtname;
  }

  return [];
};
/**
 * 获取文件和检测是否可选
 */


exports.get_extname = get_extname;

var get_files_and_is_max = function get_files_and_is_max(res, _extname) {
  var filePaths = [];
  var files = [];

  if (!_extname || _extname.length === 0) {
    return {
      filePaths: filePaths,
      files: files
    };
  }

  res.tempFiles.forEach(function (v) {
    var fileFullName = get_file_ext(v.name);
    var extname = fileFullName.ext.toLowerCase();

    if (_extname.indexOf(extname) !== -1) {
      files.push(v);
      filePaths.push(v.path);
    }
  });

  if (files.length !== res.tempFiles.length) {
    uni.showToast({
      title: "\u5F53\u524D\u9009\u62E9\u4E86".concat(res.tempFiles.length, "\u4E2A\u6587\u4EF6 \uFF0C").concat(res.tempFiles.length - files.length, " \u4E2A\u6587\u4EF6\u683C\u5F0F\u4E0D\u6B63\u786E"),
      icon: 'none',
      duration: 5000
    });
  }

  return {
    filePaths: filePaths,
    files: files
  };
};
/**
 * 获取图片信息
 * @param {Object} filepath
 */


exports.get_files_and_is_max = get_files_and_is_max;

var get_file_info = function get_file_info(filepath) {
  return new Promise(function (resolve, reject) {
    uni.getImageInfo({
      src: filepath,
      success: function success(res) {
        resolve(res);
      },
      fail: function fail(err) {
        reject(err);
      }
    });
  });
};
/**
 * 获取封装数据
 */


exports.get_file_info = get_file_info;

var get_file_data = /*#__PURE__*/function () {
  var _ref = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee(files) {
    var type,
        fileFullName,
        extname,
        filedata,
        imageinfo,
        _args = arguments;
    return _regenerator.default.wrap(function _callee$(_context) {
      while (1) {
        switch (_context.prev = _context.next) {
          case 0:
            type = _args.length > 1 && _args[1] !== undefined ? _args[1] : 'image';
            // 最终需要上传数据库的数据
            fileFullName = get_file_ext(files.name);
            extname = fileFullName.ext.toLowerCase();
            filedata = {
              name: files.name,
              uuid: files.uuid,
              extname: extname || '',
              cloudPath: files.cloudPath,
              fileType: files.fileType,
              url: files.path || files.path,
              size: files.size,
              //单位是字节
              image: {},
              path: files.path,
              video: {}
            };

            if (!(type === 'image')) {
              _context.next = 14;
              break;
            }

            _context.next = 7;
            return get_file_info(files.path);

          case 7:
            imageinfo = _context.sent;
            delete filedata.video;
            filedata.image.width = imageinfo.width;
            filedata.image.height = imageinfo.height;
            filedata.image.location = imageinfo.path;
            _context.next = 15;
            break;

          case 14:
            delete filedata.image;

          case 15:
            return _context.abrupt("return", filedata);

          case 16:
          case "end":
            return _context.stop();
        }
      }
    }, _callee);
  }));

  return function get_file_data(_x) {
    return _ref.apply(this, arguments);
  };
}();

exports.get_file_data = get_file_data;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 352:
/*!************************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-ui/lib/uni-search-bar/i18n/index.js ***!
  \************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

var _en = _interopRequireDefault(__webpack_require__(/*! ./en.json */ 353));

var _zhHans = _interopRequireDefault(__webpack_require__(/*! ./zh-Hans.json */ 354));

var _zhHant = _interopRequireDefault(__webpack_require__(/*! ./zh-Hant.json */ 355));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var _default = {
  en: _en.default,
  'zh-Hans': _zhHans.default,
  'zh-Hant': _zhHant.default
};
exports.default = _default;

/***/ }),

/***/ 353:
/*!***********************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-ui/lib/uni-search-bar/i18n/en.json ***!
  \***********************************************************************/
/*! exports provided: uni-search-bar.cancel, uni-search-bar.placeholder, default */
/***/ (function(module) {

module.exports = JSON.parse("{\"uni-search-bar.cancel\":\"cancel\",\"uni-search-bar.placeholder\":\"Search enter content\"}");

/***/ }),

/***/ 354:
/*!****************************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-ui/lib/uni-search-bar/i18n/zh-Hans.json ***!
  \****************************************************************************/
/*! exports provided: uni-search-bar.cancel, uni-search-bar.placeholder, default */
/***/ (function(module) {

module.exports = JSON.parse("{\"uni-search-bar.cancel\":\"cancel\",\"uni-search-bar.placeholder\":\"请输入搜索内容\"}");

/***/ }),

/***/ 355:
/*!****************************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-ui/lib/uni-search-bar/i18n/zh-Hant.json ***!
  \****************************************************************************/
/*! exports provided: uni-search-bar.cancel, uni-search-bar.placeholder, default */
/***/ (function(module) {

module.exports = JSON.parse("{\"uni-search-bar.cancel\":\"cancel\",\"uni-search-bar.placeholder\":\"請輸入搜索內容\"}");

/***/ }),

/***/ 363:
/*!*****************************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-ui/lib/uni-datetime-picker/i18n/index.js ***!
  \*****************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

var _en = _interopRequireDefault(__webpack_require__(/*! ./en.json */ 364));

var _zhHans = _interopRequireDefault(__webpack_require__(/*! ./zh-Hans.json */ 365));

var _zhHant = _interopRequireDefault(__webpack_require__(/*! ./zh-Hant.json */ 366));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

var _default = {
  en: _en.default,
  'zh-Hans': _zhHans.default,
  'zh-Hant': _zhHant.default
};
exports.default = _default;

/***/ }),

/***/ 364:
/*!****************************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-ui/lib/uni-datetime-picker/i18n/en.json ***!
  \****************************************************************************/
/*! exports provided: uni-datetime-picker.selectDate, uni-datetime-picker.selectTime, uni-datetime-picker.selectDateTime, uni-datetime-picker.startDate, uni-datetime-picker.endDate, uni-datetime-picker.startTime, uni-datetime-picker.endTime, uni-datetime-picker.ok, uni-datetime-picker.clear, uni-datetime-picker.cancel, uni-datetime-picker.year, uni-datetime-picker.month, uni-calender.MON, uni-calender.TUE, uni-calender.WED, uni-calender.THU, uni-calender.FRI, uni-calender.SAT, uni-calender.SUN, uni-calender.confirm, default */
/***/ (function(module) {

module.exports = JSON.parse("{\"uni-datetime-picker.selectDate\":\"select date\",\"uni-datetime-picker.selectTime\":\"select time\",\"uni-datetime-picker.selectDateTime\":\"select datetime\",\"uni-datetime-picker.startDate\":\"start date\",\"uni-datetime-picker.endDate\":\"end date\",\"uni-datetime-picker.startTime\":\"start time\",\"uni-datetime-picker.endTime\":\"end time\",\"uni-datetime-picker.ok\":\"ok\",\"uni-datetime-picker.clear\":\"clear\",\"uni-datetime-picker.cancel\":\"cancel\",\"uni-datetime-picker.year\":\"-\",\"uni-datetime-picker.month\":\"\",\"uni-calender.MON\":\"MON\",\"uni-calender.TUE\":\"TUE\",\"uni-calender.WED\":\"WED\",\"uni-calender.THU\":\"THU\",\"uni-calender.FRI\":\"FRI\",\"uni-calender.SAT\":\"SAT\",\"uni-calender.SUN\":\"SUN\",\"uni-calender.confirm\":\"confirm\"}");

/***/ }),

/***/ 365:
/*!*********************************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-ui/lib/uni-datetime-picker/i18n/zh-Hans.json ***!
  \*********************************************************************************/
/*! exports provided: uni-datetime-picker.selectDate, uni-datetime-picker.selectTime, uni-datetime-picker.selectDateTime, uni-datetime-picker.startDate, uni-datetime-picker.endDate, uni-datetime-picker.startTime, uni-datetime-picker.endTime, uni-datetime-picker.ok, uni-datetime-picker.clear, uni-datetime-picker.cancel, uni-datetime-picker.year, uni-datetime-picker.month, uni-calender.SUN, uni-calender.MON, uni-calender.TUE, uni-calender.WED, uni-calender.THU, uni-calender.FRI, uni-calender.SAT, uni-calender.confirm, default */
/***/ (function(module) {

module.exports = JSON.parse("{\"uni-datetime-picker.selectDate\":\"选择日期\",\"uni-datetime-picker.selectTime\":\"选择时间\",\"uni-datetime-picker.selectDateTime\":\"选择日期时间\",\"uni-datetime-picker.startDate\":\"开始日期\",\"uni-datetime-picker.endDate\":\"结束日期\",\"uni-datetime-picker.startTime\":\"开始时间\",\"uni-datetime-picker.endTime\":\"结束时间\",\"uni-datetime-picker.ok\":\"确定\",\"uni-datetime-picker.clear\":\"清除\",\"uni-datetime-picker.cancel\":\"取消\",\"uni-datetime-picker.year\":\"年\",\"uni-datetime-picker.month\":\"月\",\"uni-calender.SUN\":\"日\",\"uni-calender.MON\":\"一\",\"uni-calender.TUE\":\"二\",\"uni-calender.WED\":\"三\",\"uni-calender.THU\":\"四\",\"uni-calender.FRI\":\"五\",\"uni-calender.SAT\":\"六\",\"uni-calender.confirm\":\"确认\"}");

/***/ }),

/***/ 366:
/*!*********************************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-ui/lib/uni-datetime-picker/i18n/zh-Hant.json ***!
  \*********************************************************************************/
/*! exports provided: uni-datetime-picker.selectDate, uni-datetime-picker.selectTime, uni-datetime-picker.selectDateTime, uni-datetime-picker.startDate, uni-datetime-picker.endDate, uni-datetime-picker.startTime, uni-datetime-picker.endTime, uni-datetime-picker.ok, uni-datetime-picker.clear, uni-datetime-picker.cancel, uni-datetime-picker.year, uni-datetime-picker.month, uni-calender.SUN, uni-calender.MON, uni-calender.TUE, uni-calender.WED, uni-calender.THU, uni-calender.FRI, uni-calender.SAT, uni-calender.confirm, default */
/***/ (function(module) {

module.exports = JSON.parse("{\"uni-datetime-picker.selectDate\":\"選擇日期\",\"uni-datetime-picker.selectTime\":\"選擇時間\",\"uni-datetime-picker.selectDateTime\":\"選擇日期時間\",\"uni-datetime-picker.startDate\":\"開始日期\",\"uni-datetime-picker.endDate\":\"結束日期\",\"uni-datetime-picker.startTime\":\"開始时间\",\"uni-datetime-picker.endTime\":\"結束时间\",\"uni-datetime-picker.ok\":\"確定\",\"uni-datetime-picker.clear\":\"清除\",\"uni-datetime-picker.cancel\":\"取消\",\"uni-datetime-picker.year\":\"年\",\"uni-datetime-picker.month\":\"月\",\"uni-calender.SUN\":\"日\",\"uni-calender.MON\":\"一\",\"uni-calender.TUE\":\"二\",\"uni-calender.WED\":\"三\",\"uni-calender.THU\":\"四\",\"uni-calender.FRI\":\"五\",\"uni-calender.SAT\":\"六\",\"uni-calender.confirm\":\"確認\"}");

/***/ }),

/***/ 374:
/*!*****************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-ui/lib/uni-forms/validate.js ***!
  \*****************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

var _regenerator = _interopRequireDefault(__webpack_require__(/*! ./node_modules/@babel/runtime/regenerator */ 19));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return _assertThisInitialized(self); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

var pattern = {
  email: /^\S+?@\S+?\.\S+?$/,
  idcard: /^[1-9]\d{5}(18|19|([23]\d))\d{2}((0[1-9])|(10|11|12))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/,
  url: new RegExp("^(?!mailto:)(?:(?:http|https|ftp)://|//)(?:\\S+(?::\\S*)?@)?(?:(?:(?:[1-9]\\d?|1\\d\\d|2[01]\\d|22[0-3])(?:\\.(?:1?\\d{1,2}|2[0-4]\\d|25[0-5])){2}(?:\\.(?:[0-9]\\d?|1\\d\\d|2[0-4]\\d|25[0-4]))|(?:(?:[a-z\\u00a1-\\uffff0-9]+-*)*[a-z\\u00a1-\\uffff0-9]+)(?:\\.(?:[a-z\\u00a1-\\uffff0-9]+-*)*[a-z\\u00a1-\\uffff0-9]+)*(?:\\.(?:[a-z\\u00a1-\\uffff]{2,})))|localhost)(?::\\d{2,5})?(?:(/|\\?|#)[^\\s]*)?$", 'i')
};
var FORMAT_MAPPING = {
  "int": 'integer',
  "bool": 'boolean',
  "double": 'number',
  "long": 'number',
  "password": 'string' // "fileurls": 'array'

};

function formatMessage(args) {
  var resources = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  var defaultMessage = ['label'];
  defaultMessage.forEach(function (item) {
    if (args[item] === undefined) {
      args[item] = '';
    }
  });
  var str = resources;

  for (var key in args) {
    var reg = new RegExp('{' + key + '}');
    str = str.replace(reg, args[key]);
  }

  return str;
}

function isEmptyValue(value, type) {
  if (value === undefined || value === null) {
    return true;
  }

  if (typeof value === 'string' && !value) {
    return true;
  }

  if (Array.isArray(value) && !value.length) {
    return true;
  }

  if (type === 'object' && !Object.keys(value).length) {
    return true;
  }

  return false;
}

var types = {
  integer: function integer(value) {
    return types.number(value) && parseInt(value, 10) === value;
  },
  string: function string(value) {
    return typeof value === 'string';
  },
  number: function number(value) {
    if (isNaN(value)) {
      return false;
    }

    return typeof value === 'number';
  },
  "boolean": function boolean(value) {
    return typeof value === 'boolean';
  },
  "float": function float(value) {
    return types.number(value) && !types.integer(value);
  },
  array: function array(value) {
    return Array.isArray(value);
  },
  object: function object(value) {
    return _typeof(value) === 'object' && !types.array(value);
  },
  date: function date(value) {
    return value instanceof Date;
  },
  timestamp: function timestamp(value) {
    if (!this.integer(value) || Math.abs(value).toString().length > 16) {
      return false;
    }

    return true;
  },
  file: function file(value) {
    return typeof value.url === 'string';
  },
  email: function email(value) {
    return typeof value === 'string' && !!value.match(pattern.email) && value.length < 255;
  },
  url: function url(value) {
    return typeof value === 'string' && !!value.match(pattern.url);
  },
  pattern: function pattern(reg, value) {
    try {
      return new RegExp(reg).test(value);
    } catch (e) {
      return false;
    }
  },
  method: function method(value) {
    return typeof value === 'function';
  },
  idcard: function idcard(value) {
    return typeof value === 'string' && !!value.match(pattern.idcard);
  },
  'url-https': function urlHttps(value) {
    return this.url(value) && value.startsWith('https://');
  },
  'url-scheme': function urlScheme(value) {
    return value.startsWith('://');
  },
  'url-web': function urlWeb(value) {
    return false;
  }
};

var RuleValidator = /*#__PURE__*/function () {
  function RuleValidator(message) {
    _classCallCheck(this, RuleValidator);

    this._message = message;
  }

  _createClass(RuleValidator, [{
    key: "validateRule",
    value: function () {
      var _validateRule = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee(fieldKey, fieldValue, value, data, allData) {
        var result, rules, hasRequired, message, i, rule, vt, now, resultExpr;
        return _regenerator.default.wrap(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                result = null;
                rules = fieldValue.rules;
                hasRequired = rules.findIndex(function (item) {
                  return item.required;
                });

                if (!(hasRequired < 0)) {
                  _context.next = 8;
                  break;
                }

                if (!(value === null || value === undefined)) {
                  _context.next = 6;
                  break;
                }

                return _context.abrupt("return", result);

              case 6:
                if (!(typeof value === 'string' && !value.length)) {
                  _context.next = 8;
                  break;
                }

                return _context.abrupt("return", result);

              case 8:
                message = this._message;

                if (!(rules === undefined)) {
                  _context.next = 11;
                  break;
                }

                return _context.abrupt("return", message['default']);

              case 11:
                i = 0;

              case 12:
                if (!(i < rules.length)) {
                  _context.next = 35;
                  break;
                }

                rule = rules[i];
                vt = this._getValidateType(rule);
                Object.assign(rule, {
                  label: fieldValue.label || "[\"".concat(fieldKey, "\"]")
                });

                if (!RuleValidatorHelper[vt]) {
                  _context.next = 20;
                  break;
                }

                result = RuleValidatorHelper[vt](rule, value, message);

                if (!(result != null)) {
                  _context.next = 20;
                  break;
                }

                return _context.abrupt("break", 35);

              case 20:
                if (!rule.validateExpr) {
                  _context.next = 26;
                  break;
                }

                now = Date.now();
                resultExpr = rule.validateExpr(value, allData, now);

                if (!(resultExpr === false)) {
                  _context.next = 26;
                  break;
                }

                result = this._getMessage(rule, rule.errorMessage || this._message['default']);
                return _context.abrupt("break", 35);

              case 26:
                if (!rule.validateFunction) {
                  _context.next = 32;
                  break;
                }

                _context.next = 29;
                return this.validateFunction(rule, value, data, allData, vt);

              case 29:
                result = _context.sent;

                if (!(result !== null)) {
                  _context.next = 32;
                  break;
                }

                return _context.abrupt("break", 35);

              case 32:
                i++;
                _context.next = 12;
                break;

              case 35:
                if (result !== null) {
                  result = message.TAG + result;
                }

                return _context.abrupt("return", result);

              case 37:
              case "end":
                return _context.stop();
            }
          }
        }, _callee, this);
      }));

      function validateRule(_x, _x2, _x3, _x4, _x5) {
        return _validateRule.apply(this, arguments);
      }

      return validateRule;
    }()
  }, {
    key: "validateFunction",
    value: function () {
      var _validateFunction = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee2(rule, value, data, allData, vt) {
        var result, callbackMessage, res;
        return _regenerator.default.wrap(function _callee2$(_context2) {
          while (1) {
            switch (_context2.prev = _context2.next) {
              case 0:
                result = null;
                _context2.prev = 1;
                callbackMessage = null;
                _context2.next = 5;
                return rule.validateFunction(rule, value, allData || data, function (message) {
                  callbackMessage = message;
                });

              case 5:
                res = _context2.sent;

                if (callbackMessage || typeof res === 'string' && res || res === false) {
                  result = this._getMessage(rule, callbackMessage || res, vt);
                }

                _context2.next = 12;
                break;

              case 9:
                _context2.prev = 9;
                _context2.t0 = _context2["catch"](1);
                result = this._getMessage(rule, _context2.t0.message, vt);

              case 12:
                return _context2.abrupt("return", result);

              case 13:
              case "end":
                return _context2.stop();
            }
          }
        }, _callee2, this, [[1, 9]]);
      }));

      function validateFunction(_x6, _x7, _x8, _x9, _x10) {
        return _validateFunction.apply(this, arguments);
      }

      return validateFunction;
    }()
  }, {
    key: "_getMessage",
    value: function _getMessage(rule, message, vt) {
      return formatMessage(rule, message || rule.errorMessage || this._message[vt] || message['default']);
    }
  }, {
    key: "_getValidateType",
    value: function _getValidateType(rule) {
      var result = '';

      if (rule.required) {
        result = 'required';
      } else if (rule.format) {
        result = 'format';
      } else if (rule.arrayType) {
        result = 'arrayTypeFormat';
      } else if (rule.range) {
        result = 'range';
      } else if (rule.maximum !== undefined || rule.minimum !== undefined) {
        result = 'rangeNumber';
      } else if (rule.maxLength !== undefined || rule.minLength !== undefined) {
        result = 'rangeLength';
      } else if (rule.pattern) {
        result = 'pattern';
      } else if (rule.validateFunction) {
        result = 'validateFunction';
      }

      return result;
    }
  }]);

  return RuleValidator;
}();

var RuleValidatorHelper = {
  required: function required(rule, value, message) {
    if (rule.required && isEmptyValue(value, rule.format || _typeof(value))) {
      return formatMessage(rule, rule.errorMessage || message.required);
    }

    return null;
  },
  range: function range(rule, value, message) {
    var range = rule.range,
        errorMessage = rule.errorMessage;
    var list = new Array(range.length);

    for (var i = 0; i < range.length; i++) {
      var item = range[i];

      if (types.object(item) && item.value !== undefined) {
        list[i] = item.value;
      } else {
        list[i] = item;
      }
    }

    var result = false;

    if (Array.isArray(value)) {
      result = new Set(value.concat(list)).size === list.length;
    } else {
      if (list.indexOf(value) > -1) {
        result = true;
      }
    }

    if (!result) {
      return formatMessage(rule, errorMessage || message['enum']);
    }

    return null;
  },
  rangeNumber: function rangeNumber(rule, value, message) {
    if (!types.number(value)) {
      return formatMessage(rule, rule.errorMessage || message.pattern.mismatch);
    }

    var minimum = rule.minimum,
        maximum = rule.maximum,
        exclusiveMinimum = rule.exclusiveMinimum,
        exclusiveMaximum = rule.exclusiveMaximum;
    var min = exclusiveMinimum ? value <= minimum : value < minimum;
    var max = exclusiveMaximum ? value >= maximum : value > maximum;

    if (minimum !== undefined && min) {
      return formatMessage(rule, rule.errorMessage || message['number'][exclusiveMinimum ? 'exclusiveMinimum' : 'minimum']);
    } else if (maximum !== undefined && max) {
      return formatMessage(rule, rule.errorMessage || message['number'][exclusiveMaximum ? 'exclusiveMaximum' : 'maximum']);
    } else if (minimum !== undefined && maximum !== undefined && (min || max)) {
      return formatMessage(rule, rule.errorMessage || message['number'].range);
    }

    return null;
  },
  rangeLength: function rangeLength(rule, value, message) {
    if (!types.string(value) && !types.array(value)) {
      return formatMessage(rule, rule.errorMessage || message.pattern.mismatch);
    }

    var min = rule.minLength;
    var max = rule.maxLength;
    var val = value.length;

    if (min !== undefined && val < min) {
      return formatMessage(rule, rule.errorMessage || message['length'].minLength);
    } else if (max !== undefined && val > max) {
      return formatMessage(rule, rule.errorMessage || message['length'].maxLength);
    } else if (min !== undefined && max !== undefined && (val < min || val > max)) {
      return formatMessage(rule, rule.errorMessage || message['length'].range);
    }

    return null;
  },
  pattern: function pattern(rule, value, message) {
    if (!types['pattern'](rule.pattern, value)) {
      return formatMessage(rule, rule.errorMessage || message.pattern.mismatch);
    }

    return null;
  },
  format: function format(rule, value, message) {
    var customTypes = Object.keys(types);
    var format = FORMAT_MAPPING[rule.format] ? FORMAT_MAPPING[rule.format] : rule.format || rule.arrayType;

    if (customTypes.indexOf(format) > -1) {
      if (!types[format](value)) {
        return formatMessage(rule, rule.errorMessage || message.typeError);
      }
    }

    return null;
  },
  arrayTypeFormat: function arrayTypeFormat(rule, value, message) {
    if (!Array.isArray(value)) {
      return formatMessage(rule, rule.errorMessage || message.typeError);
    }

    for (var i = 0; i < value.length; i++) {
      var element = value[i];
      var formatResult = this.format(rule, element, message);

      if (formatResult !== null) {
        return formatResult;
      }
    }

    return null;
  }
};

var SchemaValidator = /*#__PURE__*/function (_RuleValidator) {
  _inherits(SchemaValidator, _RuleValidator);

  var _super = _createSuper(SchemaValidator);

  function SchemaValidator(schema, options) {
    var _this;

    _classCallCheck(this, SchemaValidator);

    _this = _super.call(this, SchemaValidator.message);
    _this._schema = schema;
    _this._options = options || null;
    return _this;
  }

  _createClass(SchemaValidator, [{
    key: "updateSchema",
    value: function updateSchema(schema) {
      this._schema = schema;
    }
  }, {
    key: "validate",
    value: function () {
      var _validate = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee3(data, allData) {
        var result;
        return _regenerator.default.wrap(function _callee3$(_context3) {
          while (1) {
            switch (_context3.prev = _context3.next) {
              case 0:
                result = this._checkFieldInSchema(data);

                if (result) {
                  _context3.next = 5;
                  break;
                }

                _context3.next = 4;
                return this.invokeValidate(data, false, allData);

              case 4:
                result = _context3.sent;

              case 5:
                return _context3.abrupt("return", result.length ? result[0] : null);

              case 6:
              case "end":
                return _context3.stop();
            }
          }
        }, _callee3, this);
      }));

      function validate(_x11, _x12) {
        return _validate.apply(this, arguments);
      }

      return validate;
    }()
  }, {
    key: "validateAll",
    value: function () {
      var _validateAll = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee4(data, allData) {
        var result;
        return _regenerator.default.wrap(function _callee4$(_context4) {
          while (1) {
            switch (_context4.prev = _context4.next) {
              case 0:
                result = this._checkFieldInSchema(data);

                if (result) {
                  _context4.next = 5;
                  break;
                }

                _context4.next = 4;
                return this.invokeValidate(data, true, allData);

              case 4:
                result = _context4.sent;

              case 5:
                return _context4.abrupt("return", result);

              case 6:
              case "end":
                return _context4.stop();
            }
          }
        }, _callee4, this);
      }));

      function validateAll(_x13, _x14) {
        return _validateAll.apply(this, arguments);
      }

      return validateAll;
    }()
  }, {
    key: "validateUpdate",
    value: function () {
      var _validateUpdate = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee5(data, allData) {
        var result;
        return _regenerator.default.wrap(function _callee5$(_context5) {
          while (1) {
            switch (_context5.prev = _context5.next) {
              case 0:
                result = this._checkFieldInSchema(data);

                if (result) {
                  _context5.next = 5;
                  break;
                }

                _context5.next = 4;
                return this.invokeValidateUpdate(data, false, allData);

              case 4:
                result = _context5.sent;

              case 5:
                return _context5.abrupt("return", result.length ? result[0] : null);

              case 6:
              case "end":
                return _context5.stop();
            }
          }
        }, _callee5, this);
      }));

      function validateUpdate(_x15, _x16) {
        return _validateUpdate.apply(this, arguments);
      }

      return validateUpdate;
    }()
  }, {
    key: "invokeValidate",
    value: function () {
      var _invokeValidate = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee6(data, all, allData) {
        var result, schema, key, value, errorMessage;
        return _regenerator.default.wrap(function _callee6$(_context6) {
          while (1) {
            switch (_context6.prev = _context6.next) {
              case 0:
                result = [];
                schema = this._schema;
                _context6.t0 = _regenerator.default.keys(schema);

              case 3:
                if ((_context6.t1 = _context6.t0()).done) {
                  _context6.next = 15;
                  break;
                }

                key = _context6.t1.value;
                value = schema[key];
                _context6.next = 8;
                return this.validateRule(key, value, data[key], data, allData);

              case 8:
                errorMessage = _context6.sent;

                if (!(errorMessage != null)) {
                  _context6.next = 13;
                  break;
                }

                result.push({
                  key: key,
                  errorMessage: errorMessage
                });

                if (all) {
                  _context6.next = 13;
                  break;
                }

                return _context6.abrupt("break", 15);

              case 13:
                _context6.next = 3;
                break;

              case 15:
                return _context6.abrupt("return", result);

              case 16:
              case "end":
                return _context6.stop();
            }
          }
        }, _callee6, this);
      }));

      function invokeValidate(_x17, _x18, _x19) {
        return _invokeValidate.apply(this, arguments);
      }

      return invokeValidate;
    }()
  }, {
    key: "invokeValidateUpdate",
    value: function () {
      var _invokeValidateUpdate = _asyncToGenerator( /*#__PURE__*/_regenerator.default.mark(function _callee7(data, all, allData) {
        var result, key, errorMessage;
        return _regenerator.default.wrap(function _callee7$(_context7) {
          while (1) {
            switch (_context7.prev = _context7.next) {
              case 0:
                result = [];
                _context7.t0 = _regenerator.default.keys(data);

              case 2:
                if ((_context7.t1 = _context7.t0()).done) {
                  _context7.next = 13;
                  break;
                }

                key = _context7.t1.value;
                _context7.next = 6;
                return this.validateRule(key, this._schema[key], data[key], data, allData);

              case 6:
                errorMessage = _context7.sent;

                if (!(errorMessage != null)) {
                  _context7.next = 11;
                  break;
                }

                result.push({
                  key: key,
                  errorMessage: errorMessage
                });

                if (all) {
                  _context7.next = 11;
                  break;
                }

                return _context7.abrupt("break", 13);

              case 11:
                _context7.next = 2;
                break;

              case 13:
                return _context7.abrupt("return", result);

              case 14:
              case "end":
                return _context7.stop();
            }
          }
        }, _callee7, this);
      }));

      function invokeValidateUpdate(_x20, _x21, _x22) {
        return _invokeValidateUpdate.apply(this, arguments);
      }

      return invokeValidateUpdate;
    }()
  }, {
    key: "_checkFieldInSchema",
    value: function _checkFieldInSchema(data) {
      var keys = Object.keys(data);
      var keys2 = Object.keys(this._schema);

      if (new Set(keys.concat(keys2)).size === keys2.length) {
        return '';
      }

      var noExistFields = keys.filter(function (key) {
        return keys2.indexOf(key) < 0;
      });
      var errorMessage = formatMessage({
        field: JSON.stringify(noExistFields)
      }, SchemaValidator.message.TAG + SchemaValidator.message['defaultInvalid']);
      return [{
        key: 'invalid',
        errorMessage: errorMessage
      }];
    }
  }]);

  return SchemaValidator;
}(RuleValidator);

function Message() {
  return {
    TAG: "",
    default: '验证错误',
    defaultInvalid: '提交的字段{field}在数据库中并不存在',
    validateFunction: '验证无效',
    required: '{label}必填',
    'enum': '{label}超出范围',
    timestamp: '{label}格式无效',
    whitespace: '{label}不能为空',
    typeError: '{label}类型无效',
    date: {
      format: '{label}日期{value}格式无效',
      parse: '{label}日期无法解析,{value}无效',
      invalid: '{label}日期{value}无效'
    },
    length: {
      minLength: '{label}长度不能少于{minLength}',
      maxLength: '{label}长度不能超过{maxLength}',
      range: '{label}必须介于{minLength}和{maxLength}之间'
    },
    number: {
      minimum: '{label}不能小于{minimum}',
      maximum: '{label}不能大于{maximum}',
      exclusiveMinimum: '{label}不能小于等于{minimum}',
      exclusiveMaximum: '{label}不能大于等于{maximum}',
      range: '{label}必须介于{minimum}and{maximum}之间'
    },
    pattern: {
      mismatch: '{label}格式不匹配'
    }
  };
}

SchemaValidator.message = new Message();
var _default = SchemaValidator;
exports.default = _default;

/***/ }),

/***/ 375:
/*!**************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-ui/lib/uni-forms/utils.js ***!
  \**************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.typeFilter = exports.type = exports.setDataValue = exports.realName = exports.rawData = exports.objSet = exports.objGet = exports.name2arr = exports.isRequiredField = exports.isRealName = exports.isNumber = exports.isEqual = exports.isBoolean = exports.getValue = exports.getDataValueType = exports.getDataValue = exports.deepCopy = void 0;

function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

/**
 * 简单处理对象拷贝
 * @param {Obejct} 被拷贝对象
 * @@return {Object} 拷贝对象
 */
var deepCopy = function deepCopy(val) {
  return JSON.parse(JSON.stringify(val));
};
/**
 * 过滤数字类型
 * @param {String} format 数字类型
 * @@return {Boolean} 返回是否为数字类型
 */


exports.deepCopy = deepCopy;

var typeFilter = function typeFilter(format) {
  return format === 'int' || format === 'double' || format === 'number' || format === 'timestamp';
};
/**
 * 把 value 转换成指定的类型，用于处理初始值，原因是初始值需要入库不能为 undefined
 * @param {String} key 字段名
 * @param {any} value 字段值
 * @param {Object} rules 表单校验规则
 */


exports.typeFilter = typeFilter;

var getValue = function getValue(key, value, rules) {
  var isRuleNumType = rules.find(function (val) {
    return val.format && typeFilter(val.format);
  });
  var isRuleBoolType = rules.find(function (val) {
    return val.format && val.format === 'boolean' || val.format === 'bool';
  }); // 输入类型为 number

  if (!!isRuleNumType) {
    if (!value && value !== 0) {
      value = null;
    } else {
      value = isNumber(Number(value)) ? Number(value) : value;
    }
  } // 输入类型为 boolean


  if (!!isRuleBoolType) {
    value = isBoolean(value) ? value : false;
  }

  return value;
};
/**
 * 获取表单数据
 * @param {String|Array} name 真实名称，需要使用 realName 获取
 * @param {Object} data 原始数据
 * @param {any} value  需要设置的值
 */


exports.getValue = getValue;

var setDataValue = function setDataValue(field, formdata, value) {
  formdata[field] = value;
  return value || '';
};
/**
 * 获取表单数据
 * @param {String|Array} field 真实名称，需要使用 realName 获取
 * @param {Object} data 原始数据
 */


exports.setDataValue = setDataValue;

var getDataValue = function getDataValue(field, data) {
  return objGet(data, field);
};
/**
 * 获取表单类型
 * @param {String|Array} field 真实名称，需要使用 realName 获取
 */


exports.getDataValue = getDataValue;

var getDataValueType = function getDataValueType(field, data) {
  var value = getDataValue(field, data);
  return {
    type: type(value),
    value: value
  };
};
/**
 * 获取表单可用的真实name
 * @param {String|Array} name 表单name
 * @@return {String} 表单可用的真实name
 */


exports.getDataValueType = getDataValueType;

var realName = function realName(name) {
  var data = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};

  var base_name = _basePath(name);

  if (_typeof(base_name) === 'object' && Array.isArray(base_name) && base_name.length > 1) {
    var realname = base_name.reduce(function (a, b) {
      return a += "#".concat(b);
    }, '_formdata_');
    return realname;
  }

  return base_name[0] || name;
};
/**
 * 判断是否表单可用的真实name
 * @param {String|Array} name 表单name
 * @@return {String} 表单可用的真实name
 */


exports.realName = realName;

var isRealName = function isRealName(name) {
  var reg = /^_formdata_#*/;
  return reg.test(name);
};
/**
 * 获取表单数据的原始格式
 * @@return {Object|Array} object 需要解析的数据
 */


exports.isRealName = isRealName;

var rawData = function rawData() {
  var object = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  var name = arguments.length > 1 ? arguments[1] : undefined;
  var newData = JSON.parse(JSON.stringify(object));
  var formData = {};

  for (var i in newData) {
    var path = name2arr(i);
    objSet(formData, path, newData[i]);
  }

  return formData;
};
/**
 * 真实name还原为 array
 * @param {*} name 
 */


exports.rawData = rawData;

var name2arr = function name2arr(name) {
  var field = name.replace('_formdata_#', '');
  field = field.split('#').map(function (v) {
    return isNumber(v) ? Number(v) : v;
  });
  return field;
};
/**
 * 对象中设置值
 * @param {Object|Array} object 源数据
 * @param {String| Array} path 'a.b.c' 或 ['a',0,'b','c']
 * @param {String} value 需要设置的值
 */


exports.name2arr = name2arr;

var objSet = function objSet(object, path, value) {
  if (_typeof(object) !== 'object') return object;

  _basePath(path).reduce(function (o, k, i, _) {
    if (i === _.length - 1) {
      // 若遍历结束直接赋值
      o[k] = value;
      return null;
    } else if (k in o) {
      // 若存在对应路径，则返回找到的对象，进行下一次遍历
      return o[k];
    } else {
      // 若不存在对应路径，则创建对应对象，若下一路径是数字，新对象赋值为空数组，否则赋值为空对象
      o[k] = /^[0-9]{1,}$/.test(_[i + 1]) ? [] : {};
      return o[k];
    }
  }, object); // 返回object


  return object;
}; // 处理 path， path有三种形式：'a[0].b.c'、'a.0.b.c' 和 ['a','0','b','c']，需要统一处理成数组，便于后续使用


exports.objSet = objSet;

function _basePath(path) {
  // 若是数组，则直接返回
  if (Array.isArray(path)) return path; // 若有 '[',']'，则替换成将 '[' 替换成 '.',去掉 ']'

  return path.replace(/\[/g, '.').replace(/\]/g, '').split('.');
}
/**
 * 从对象中获取值
 * @param {Object|Array} object 源数据
 * @param {String| Array} path 'a.b.c' 或 ['a',0,'b','c']
 * @param {String} defaultVal 如果无法从调用链中获取值的默认值
 */


var objGet = function objGet(object, path) {
  var defaultVal = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'undefined';

  // 先将path处理成统一格式
  var newPath = _basePath(path); // 递归处理，返回最后结果


  var val = newPath.reduce(function (o, k) {
    return (o || {})[k];
  }, object);
  return !val || val !== undefined ? val : defaultVal;
};
/**
 * 是否为 number 类型 
 * @param {any} num 需要判断的值
 * @return {Boolean} 是否为 number
 */


exports.objGet = objGet;

var isNumber = function isNumber(num) {
  return !isNaN(Number(num));
};
/**
 * 是否为 boolean 类型 
 * @param {any} bool 需要判断的值
 * @return {Boolean} 是否为 boolean
 */


exports.isNumber = isNumber;

var isBoolean = function isBoolean(bool) {
  return typeof bool === 'boolean';
};
/**
 * 是否有必填字段
 * @param {Object} rules 规则
 * @return {Boolean} 是否有必填字段
 */


exports.isBoolean = isBoolean;

var isRequiredField = function isRequiredField(rules) {
  var isNoField = false;

  for (var i = 0; i < rules.length; i++) {
    var ruleData = rules[i];

    if (ruleData.required) {
      isNoField = true;
      break;
    }
  }

  return isNoField;
};
/**
 * 获取数据类型
 * @param {Any} obj 需要获取数据类型的值
 */


exports.isRequiredField = isRequiredField;

var type = function type(obj) {
  var class2type = {}; // 生成class2type映射

  "Boolean Number String Function Array Date RegExp Object Error".split(" ").map(function (item, index) {
    class2type["[object " + item + "]"] = item.toLowerCase();
  });

  if (obj == null) {
    return obj + "";
  }

  return _typeof(obj) === "object" || typeof obj === "function" ? class2type[Object.prototype.toString.call(obj)] || "object" : _typeof(obj);
};
/**
 * 判断两个值是否相等
 * @param {any} a 值  
 * @param {any} b 值  
 * @return {Boolean} 是否相等
 */


exports.type = type;

var isEqual = function isEqual(a, b) {
  //如果a和b本来就全等
  if (a === b) {
    //判断是否为0和-0
    return a !== 0 || 1 / a === 1 / b;
  } //判断是否为null和undefined


  if (a == null || b == null) {
    return a === b;
  } //接下来判断a和b的数据类型


  var classNameA = toString.call(a),
      classNameB = toString.call(b); //如果数据类型不相等，则返回false

  if (classNameA !== classNameB) {
    return false;
  } //如果数据类型相等，再根据不同数据类型分别判断


  switch (classNameA) {
    case '[object RegExp]':
    case '[object String]':
      //进行字符串转换比较
      return '' + a === '' + b;

    case '[object Number]':
      //进行数字转换比较,判断是否为NaN
      if (+a !== +a) {
        return +b !== +b;
      } //判断是否为0或-0


      return +a === 0 ? 1 / +a === 1 / b : +a === +b;

    case '[object Date]':
    case '[object Boolean]':
      return +a === +b;
  } //如果是对象类型


  if (classNameA == '[object Object]') {
    //获取a和b的属性长度
    var propsA = Object.getOwnPropertyNames(a),
        propsB = Object.getOwnPropertyNames(b);

    if (propsA.length != propsB.length) {
      return false;
    }

    for (var i = 0; i < propsA.length; i++) {
      var propName = propsA[i]; //如果对应属性对应值不相等，则返回false

      if (a[propName] !== b[propName]) {
        return false;
      }
    }

    return true;
  } //如果是数组类型


  if (classNameA == '[object Array]') {
    if (a.toString() == b.toString()) {
      return true;
    }

    return false;
  }
};

exports.isEqual = isEqual;

/***/ }),

/***/ 383:
/*!************************************************!*\
  !*** ./src/components/dw-upload/uploadutil.js ***!
  \************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) { symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); } keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(Object(source), true).forEach(function (key) { _defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

var _default = {
  chooseImage: function chooseImage(options) {
    return new Promise(function (resolve, reject) {
      uni.chooseImage(_objectSpread(_objectSpread({}, options), {}, {
        success: function success(res) {
          resolve(res.tempFilePaths);
        },
        fail: function fail(err) {
          console.error('选择图片失败');
          console.error(err);
          reject(err);
        }
      }));
    });
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 4:
/*!*************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-i18n/dist/uni-i18n.es.js ***!
  \*************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni, global) {

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.LOCALE_ZH_HANT = exports.LOCALE_ZH_HANS = exports.LOCALE_FR = exports.LOCALE_ES = exports.LOCALE_EN = exports.I18n = exports.Formatter = void 0;
exports.compileI18nJsonStr = compileI18nJsonStr;
exports.hasI18nJson = hasI18nJson;
exports.initVueI18n = initVueI18n;
exports.isI18nStr = isI18nStr;
exports.isString = void 0;
exports.normalizeLocale = normalizeLocale;
exports.parseI18nJson = parseI18nJson;
exports.resolveLocale = resolveLocale;

function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function _iterableToArrayLimit(arr, i) { var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"]; if (_i == null) return; var _arr = []; var _n = true; var _d = false; var _s, _e; try { for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

var isArray = Array.isArray;

var isObject = function isObject(val) {
  return val !== null && _typeof(val) === 'object';
};

var defaultDelimiters = ['{', '}'];

var BaseFormatter = /*#__PURE__*/function () {
  function BaseFormatter() {
    _classCallCheck(this, BaseFormatter);

    this._caches = Object.create(null);
  }

  _createClass(BaseFormatter, [{
    key: "interpolate",
    value: function interpolate(message, values) {
      var delimiters = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : defaultDelimiters;

      if (!values) {
        return [message];
      }

      var tokens = this._caches[message];

      if (!tokens) {
        tokens = parse(message, delimiters);
        this._caches[message] = tokens;
      }

      return compile(tokens, values);
    }
  }]);

  return BaseFormatter;
}();

exports.Formatter = BaseFormatter;
var RE_TOKEN_LIST_VALUE = /^(?:\d)+/;
var RE_TOKEN_NAMED_VALUE = /^(?:\w)+/;

function parse(format, _ref) {
  var _ref2 = _slicedToArray(_ref, 2),
      startDelimiter = _ref2[0],
      endDelimiter = _ref2[1];

  var tokens = [];
  var position = 0;
  var text = '';

  while (position < format.length) {
    var char = format[position++];

    if (char === startDelimiter) {
      if (text) {
        tokens.push({
          type: 'text',
          value: text
        });
      }

      text = '';
      var sub = '';
      char = format[position++];

      while (char !== undefined && char !== endDelimiter) {
        sub += char;
        char = format[position++];
      }

      var isClosed = char === endDelimiter;
      var type = RE_TOKEN_LIST_VALUE.test(sub) ? 'list' : isClosed && RE_TOKEN_NAMED_VALUE.test(sub) ? 'named' : 'unknown';
      tokens.push({
        value: sub,
        type: type
      });
    } //  else if (char === '%') {
    //   // when found rails i18n syntax, skip text capture
    //   if (format[position] !== '{') {
    //     text += char
    //   }
    // }
    else {
      text += char;
    }
  }

  text && tokens.push({
    type: 'text',
    value: text
  });
  return tokens;
}

function compile(tokens, values) {
  var compiled = [];
  var index = 0;
  var mode = isArray(values) ? 'list' : isObject(values) ? 'named' : 'unknown';

  if (mode === 'unknown') {
    return compiled;
  }

  while (index < tokens.length) {
    var token = tokens[index];

    switch (token.type) {
      case 'text':
        compiled.push(token.value);
        break;

      case 'list':
        compiled.push(values[parseInt(token.value, 10)]);
        break;

      case 'named':
        if (mode === 'named') {
          compiled.push(values[token.value]);
        } else {
          if (true) {
            console.warn("Type of token '".concat(token.type, "' and format of value '").concat(mode, "' don't match!"));
          }
        }

        break;

      case 'unknown':
        if (true) {
          console.warn("Detect 'unknown' type of token!");
        }

        break;
    }

    index++;
  }

  return compiled;
}

var LOCALE_ZH_HANS = 'zh-Hans';
exports.LOCALE_ZH_HANS = LOCALE_ZH_HANS;
var LOCALE_ZH_HANT = 'zh-Hant';
exports.LOCALE_ZH_HANT = LOCALE_ZH_HANT;
var LOCALE_EN = 'en';
exports.LOCALE_EN = LOCALE_EN;
var LOCALE_FR = 'fr';
exports.LOCALE_FR = LOCALE_FR;
var LOCALE_ES = 'es';
exports.LOCALE_ES = LOCALE_ES;
var hasOwnProperty = Object.prototype.hasOwnProperty;

var hasOwn = function hasOwn(val, key) {
  return hasOwnProperty.call(val, key);
};

var defaultFormatter = new BaseFormatter();

function include(str, parts) {
  return !!parts.find(function (part) {
    return str.indexOf(part) !== -1;
  });
}

function startsWith(str, parts) {
  return parts.find(function (part) {
    return str.indexOf(part) === 0;
  });
}

function normalizeLocale(locale, messages) {
  if (!locale) {
    return;
  }

  locale = locale.trim().replace(/_/g, '-');

  if (messages && messages[locale]) {
    return locale;
  }

  locale = locale.toLowerCase();

  if (locale.indexOf('zh') === 0) {
    if (locale.indexOf('-hans') > -1) {
      return LOCALE_ZH_HANS;
    }

    if (locale.indexOf('-hant') > -1) {
      return LOCALE_ZH_HANT;
    }

    if (include(locale, ['-tw', '-hk', '-mo', '-cht'])) {
      return LOCALE_ZH_HANT;
    }

    return LOCALE_ZH_HANS;
  }

  var lang = startsWith(locale, [LOCALE_EN, LOCALE_FR, LOCALE_ES]);

  if (lang) {
    return lang;
  }
}

var I18n = /*#__PURE__*/function () {
  function I18n(_ref3) {
    var locale = _ref3.locale,
        fallbackLocale = _ref3.fallbackLocale,
        messages = _ref3.messages,
        watcher = _ref3.watcher,
        formater = _ref3.formater;

    _classCallCheck(this, I18n);

    this.locale = LOCALE_EN;
    this.fallbackLocale = LOCALE_EN;
    this.message = {};
    this.messages = {};
    this.watchers = [];

    if (fallbackLocale) {
      this.fallbackLocale = fallbackLocale;
    }

    this.formater = formater || defaultFormatter;
    this.messages = messages || {};
    this.setLocale(locale || LOCALE_EN);

    if (watcher) {
      this.watchLocale(watcher);
    }
  }

  _createClass(I18n, [{
    key: "setLocale",
    value: function setLocale(locale) {
      var _this = this;

      var oldLocale = this.locale;
      this.locale = normalizeLocale(locale, this.messages) || this.fallbackLocale;

      if (!this.messages[this.locale]) {
        // 可能初始化时不存在
        this.messages[this.locale] = {};
      }

      this.message = this.messages[this.locale]; // 仅发生变化时，通知

      if (oldLocale !== this.locale) {
        this.watchers.forEach(function (watcher) {
          watcher(_this.locale, oldLocale);
        });
      }
    }
  }, {
    key: "getLocale",
    value: function getLocale() {
      return this.locale;
    }
  }, {
    key: "watchLocale",
    value: function watchLocale(fn) {
      var _this2 = this;

      var index = this.watchers.push(fn) - 1;
      return function () {
        _this2.watchers.splice(index, 1);
      };
    }
  }, {
    key: "add",
    value: function add(locale, message) {
      var override = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
      var curMessages = this.messages[locale];

      if (curMessages) {
        if (override) {
          Object.assign(curMessages, message);
        } else {
          Object.keys(message).forEach(function (key) {
            if (!hasOwn(curMessages, key)) {
              curMessages[key] = message[key];
            }
          });
        }
      } else {
        this.messages[locale] = message;
      }
    }
  }, {
    key: "f",
    value: function f(message, values, delimiters) {
      return this.formater.interpolate(message, values, delimiters).join('');
    }
  }, {
    key: "t",
    value: function t(key, locale, values) {
      var message = this.message;

      if (typeof locale === 'string') {
        locale = normalizeLocale(locale, this.messages);
        locale && (message = this.messages[locale]);
      } else {
        values = locale;
      }

      if (!hasOwn(message, key)) {
        console.warn("Cannot translate the value of keypath ".concat(key, ". Use the value of keypath as default."));
        return key;
      }

      return this.formater.interpolate(message[key], values).join('');
    }
  }]);

  return I18n;
}();

exports.I18n = I18n;

function watchAppLocale(appVm, i18n) {
  // 需要保证 watch 的触发在组件渲染之前
  if (appVm.$watchLocale) {
    // vue2
    appVm.$watchLocale(function (newLocale) {
      i18n.setLocale(newLocale);
    });
  } else {
    appVm.$watch(function () {
      return appVm.$locale;
    }, function (newLocale) {
      i18n.setLocale(newLocale);
    });
  }
}

function getDefaultLocale() {
  if (typeof uni !== 'undefined' && uni.getLocale) {
    return uni.getLocale();
  } // 小程序平台，uni 和 uni-i18n 互相引用，导致访问不到 uni，故在 global 上挂了 getLocale


  if (typeof global !== 'undefined' && global.getLocale) {
    return global.getLocale();
  }

  return LOCALE_EN;
}

function initVueI18n(locale) {
  var messages = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  var fallbackLocale = arguments.length > 2 ? arguments[2] : undefined;
  var watcher = arguments.length > 3 ? arguments[3] : undefined;

  // 兼容旧版本入参
  if (typeof locale !== 'string') {
    var _ref4 = [messages, locale];
    locale = _ref4[0];
    messages = _ref4[1];
  }

  if (typeof locale !== 'string') {
    // 因为小程序平台，uni-i18n 和 uni 互相引用，导致此时访问 uni 时，为 undefined
    locale = getDefaultLocale();
  }

  if (typeof fallbackLocale !== 'string') {
    fallbackLocale = typeof __uniConfig !== 'undefined' && __uniConfig.fallbackLocale || LOCALE_EN;
  }

  var i18n = new I18n({
    locale: locale,
    fallbackLocale: fallbackLocale,
    messages: messages,
    watcher: watcher
  });

  var _t = function t(key, values) {
    if (typeof getApp !== 'function') {
      // app view

      /* eslint-disable no-func-assign */
      _t = function t(key, values) {
        return i18n.t(key, values);
      };
    } else {
      var isWatchedAppLocale = false;

      _t = function t(key, values) {
        var appVm = getApp().$vm; // 可能$vm还不存在，比如在支付宝小程序中，组件定义较早，在props的default里使用了t()函数（如uni-goods-nav），此时app还未初始化
        // options: {
        // 	type: Array,
        // 	default () {
        // 		return [{
        // 			icon: 'shop',
        // 			text: t("uni-goods-nav.options.shop"),
        // 		}, {
        // 			icon: 'cart',
        // 			text: t("uni-goods-nav.options.cart")
        // 		}]
        // 	}
        // },

        if (appVm) {
          // 触发响应式
          appVm.$locale;

          if (!isWatchedAppLocale) {
            isWatchedAppLocale = true;
            watchAppLocale(appVm, i18n);
          }
        }

        return i18n.t(key, values);
      };
    }

    return _t(key, values);
  };

  return {
    i18n: i18n,
    f: function f(message, values, delimiters) {
      return i18n.f(message, values, delimiters);
    },
    t: function t(key, values) {
      return _t(key, values);
    },
    add: function add(locale, message) {
      var override = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : true;
      return i18n.add(locale, message, override);
    },
    watch: function watch(fn) {
      return i18n.watchLocale(fn);
    },
    getLocale: function getLocale() {
      return i18n.getLocale();
    },
    setLocale: function setLocale(newLocale) {
      return i18n.setLocale(newLocale);
    }
  };
}

var isString = function isString(val) {
  return typeof val === 'string';
};

exports.isString = isString;
var formater;

function hasI18nJson(jsonObj, delimiters) {
  if (!formater) {
    formater = new BaseFormatter();
  }

  return walkJsonObj(jsonObj, function (jsonObj, key) {
    var value = jsonObj[key];

    if (isString(value)) {
      if (isI18nStr(value, delimiters)) {
        return true;
      }
    } else {
      return hasI18nJson(value, delimiters);
    }
  });
}

function parseI18nJson(jsonObj, values, delimiters) {
  if (!formater) {
    formater = new BaseFormatter();
  }

  walkJsonObj(jsonObj, function (jsonObj, key) {
    var value = jsonObj[key];

    if (isString(value)) {
      if (isI18nStr(value, delimiters)) {
        jsonObj[key] = compileStr(value, values, delimiters);
      }
    } else {
      parseI18nJson(value, values, delimiters);
    }
  });
  return jsonObj;
}

function compileI18nJsonStr(jsonStr, _ref5) {
  var locale = _ref5.locale,
      locales = _ref5.locales,
      delimiters = _ref5.delimiters;

  if (!isI18nStr(jsonStr, delimiters)) {
    return jsonStr;
  }

  if (!formater) {
    formater = new BaseFormatter();
  }

  var localeValues = [];
  Object.keys(locales).forEach(function (name) {
    if (name !== locale) {
      localeValues.push({
        locale: name,
        values: locales[name]
      });
    }
  });
  localeValues.unshift({
    locale: locale,
    values: locales[locale]
  });

  try {
    return JSON.stringify(compileJsonObj(JSON.parse(jsonStr), localeValues, delimiters), null, 2);
  } catch (e) {}

  return jsonStr;
}

function isI18nStr(value, delimiters) {
  return value.indexOf(delimiters[0]) > -1;
}

function compileStr(value, values, delimiters) {
  return formater.interpolate(value, values, delimiters).join('');
}

function compileValue(jsonObj, key, localeValues, delimiters) {
  var value = jsonObj[key];

  if (isString(value)) {
    // 存在国际化
    if (isI18nStr(value, delimiters)) {
      jsonObj[key] = compileStr(value, localeValues[0].values, delimiters);

      if (localeValues.length > 1) {
        // 格式化国际化语言
        var valueLocales = jsonObj[key + 'Locales'] = {};
        localeValues.forEach(function (localValue) {
          valueLocales[localValue.locale] = compileStr(value, localValue.values, delimiters);
        });
      }
    }
  } else {
    compileJsonObj(value, localeValues, delimiters);
  }
}

function compileJsonObj(jsonObj, localeValues, delimiters) {
  walkJsonObj(jsonObj, function (jsonObj, key) {
    compileValue(jsonObj, key, localeValues, delimiters);
  });
  return jsonObj;
}

function walkJsonObj(jsonObj, walk) {
  if (isArray(jsonObj)) {
    for (var i = 0; i < jsonObj.length; i++) {
      if (walk(jsonObj, i)) {
        return true;
      }
    }
  } else if (isObject(jsonObj)) {
    for (var key in jsonObj) {
      if (walk(jsonObj, key)) {
        return true;
      }
    }
  }

  return false;
}

function resolveLocale(locales) {
  return function (locale) {
    if (!locale) {
      return locale;
    }

    locale = normalizeLocale(locale) || locale;
    return resolveLocaleChain(locale).find(function (locale) {
      return locales.indexOf(locale) > -1;
    });
  };
}

function resolveLocaleChain(locale) {
  var chain = [];
  var tokens = locale.split('-');

  while (tokens.length) {
    chain.push(tokens.join('-'));
    tokens.pop();
  }

  return chain;
}
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["default"], __webpack_require__(/*! ./../../../webpack/buildin/global.js */ 2)))

/***/ }),

/***/ 422:
/*!*****************************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-ui/lib/uni-transition/createAnimation.js ***!
  \*****************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createAnimation = createAnimation;

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) { symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); } keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(Object(source), true).forEach(function (key) { _defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(Object(source)).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

// const defaultOption = {
// 	duration: 300,
// 	timingFunction: 'linear',
// 	delay: 0,
// 	transformOrigin: '50% 50% 0'
// }
var MPAnimation = /*#__PURE__*/function () {
  function MPAnimation(options, _this) {
    _classCallCheck(this, MPAnimation);

    this.options = options; // 在iOS10+QQ小程序平台下，传给原生的对象一定是个普通对象而不是Proxy对象，否则会报parameter should be Object instead of ProxyObject的错误

    this.animation = uni.createAnimation(_objectSpread({}, options));
    this.currentStepAnimates = {};
    this.next = 0;
    this.$ = _this;
  }

  _createClass(MPAnimation, [{
    key: "_nvuePushAnimates",
    value: function _nvuePushAnimates(type, args) {
      var aniObj = this.currentStepAnimates[this.next];
      var styles = {};

      if (!aniObj) {
        styles = {
          styles: {},
          config: {}
        };
      } else {
        styles = aniObj;
      }

      if (animateTypes1.includes(type)) {
        if (!styles.styles.transform) {
          styles.styles.transform = '';
        }

        var unit = '';

        if (type === 'rotate') {
          unit = 'deg';
        }

        styles.styles.transform += "".concat(type, "(").concat(args + unit, ") ");
      } else {
        styles.styles[type] = "".concat(args);
      }

      this.currentStepAnimates[this.next] = styles;
    }
  }, {
    key: "_animateRun",
    value: function _animateRun() {
      var styles = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      var config = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var ref = this.$.$refs['ani'].ref;
      if (!ref) return;
      return new Promise(function (resolve, reject) {
        nvueAnimation.transition(ref, _objectSpread({
          styles: styles
        }, config), function (res) {
          resolve();
        });
      });
    }
  }, {
    key: "_nvueNextAnimate",
    value: function _nvueNextAnimate(animates) {
      var _this2 = this;

      var step = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      var fn = arguments.length > 2 ? arguments[2] : undefined;
      var obj = animates[step];

      if (obj) {
        var styles = obj.styles,
            config = obj.config;

        this._animateRun(styles, config).then(function () {
          step += 1;

          _this2._nvueNextAnimate(animates, step, fn);
        });
      } else {
        this.currentStepAnimates = {};
        typeof fn === 'function' && fn();
        this.isEnd = true;
      }
    }
  }, {
    key: "step",
    value: function step() {
      var config = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      this.animation.step(config);
      return this;
    }
  }, {
    key: "run",
    value: function run(fn) {
      this.$.animationData = this.animation.export();
      this.$.timer = setTimeout(function () {
        typeof fn === 'function' && fn();
      }, this.$.durationTime);
    }
  }]);

  return MPAnimation;
}();

var animateTypes1 = ['matrix', 'matrix3d', 'rotate', 'rotate3d', 'rotateX', 'rotateY', 'rotateZ', 'scale', 'scale3d', 'scaleX', 'scaleY', 'scaleZ', 'skew', 'skewX', 'skewY', 'translate', 'translate3d', 'translateX', 'translateY', 'translateZ'];
var animateTypes2 = ['opacity', 'backgroundColor'];
var animateTypes3 = ['width', 'height', 'left', 'right', 'top', 'bottom'];
animateTypes1.concat(animateTypes2, animateTypes3).forEach(function (type) {
  MPAnimation.prototype[type] = function () {
    var _this$animation;

    (_this$animation = this.animation)[type].apply(_this$animation, arguments);

    return this;
  };
});

function createAnimation(option, _this) {
  if (!_this) return;
  clearTimeout(_this.timer);
  return new MPAnimation(option, _this);
}
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 1)["default"]))

/***/ }),

/***/ 428:
/*!***********************************************************************!*\
  !*** ./node_modules/@dcloudio/uni-ui/lib/uni-datetime-picker/util.js ***!
  \***********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

function _typeof(obj) { "@babel/helpers - typeof"; if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

var Calendar = /*#__PURE__*/function () {
  function Calendar() {
    var _ref = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
        date = _ref.date,
        selected = _ref.selected,
        startDate = _ref.startDate,
        endDate = _ref.endDate,
        range = _ref.range;

    _classCallCheck(this, Calendar);

    // 当前日期
    this.date = this.getDate(new Date()); // 当前初入日期
    // 打点信息

    this.selected = selected || []; // 范围开始

    this.startDate = startDate; // 范围结束

    this.endDate = endDate;
    this.range = range; // 多选状态

    this.cleanMultipleStatus(); // 每周日期

    this.weeks = {}; // this._getWeek(this.date.fullDate)
    // this.multipleStatus = multipleStatus

    this.lastHover = false;
  }
  /**
   * 设置日期
   * @param {Object} date
   */


  _createClass(Calendar, [{
    key: "setDate",
    value: function setDate(date) {
      this.selectDate = this.getDate(date);

      this._getWeek(this.selectDate.fullDate);
    }
    /**
     * 清理多选状态
     */

  }, {
    key: "cleanMultipleStatus",
    value: function cleanMultipleStatus() {
      this.multipleStatus = {
        before: '',
        after: '',
        data: []
      };
    }
    /**
     * 重置开始日期
     */

  }, {
    key: "resetSatrtDate",
    value: function resetSatrtDate(startDate) {
      // 范围开始
      this.startDate = startDate;
    }
    /**
     * 重置结束日期
     */

  }, {
    key: "resetEndDate",
    value: function resetEndDate(endDate) {
      // 范围结束
      this.endDate = endDate;
    }
    /**
     * 获取任意时间
     */

  }, {
    key: "getDate",
    value: function getDate(date) {
      var AddDayCount = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
      var str = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 'day';

      if (!date) {
        date = new Date();
      }

      if (_typeof(date) !== 'object') {
        date = date.replace(/-/g, '/');
      }

      var dd = new Date(date);

      switch (str) {
        case 'day':
          dd.setDate(dd.getDate() + AddDayCount); // 获取AddDayCount天后的日期

          break;

        case 'month':
          if (dd.getDate() === 31) {
            dd.setDate(dd.getDate() + AddDayCount);
          } else {
            var preMonth = dd.getMonth();
            dd.setMonth(preMonth + AddDayCount); // 获取AddDayCount天后的日期

            var nextMonth = dd.getMonth();

            if (nextMonth - preMonth > AddDayCount) {
              dd.setMonth(nextMonth - (nextMonth - preMonth - AddDayCount));
            }
          }

          break;

        case 'year':
          dd.setFullYear(dd.getFullYear() + AddDayCount); // 获取AddDayCount天后的日期

          break;
      }

      var y = dd.getFullYear();
      var m = dd.getMonth() + 1 < 10 ? '0' + (dd.getMonth() + 1) : dd.getMonth() + 1; // 获取当前月份的日期，不足10补0

      var d = dd.getDate() < 10 ? '0' + dd.getDate() : dd.getDate(); // 获取当前几号，不足10补0

      return {
        fullDate: y + '-' + m + '-' + d,
        year: y,
        month: m,
        date: d,
        day: dd.getDay()
      };
    }
    /**
     * 获取上月剩余天数
     */

  }, {
    key: "_getLastMonthDays",
    value: function _getLastMonthDays(firstDay, full) {
      var dateArr = [];

      for (var i = firstDay; i > 0; i--) {
        var beforeDate = new Date(full.year, full.month - 1, -i + 1).getDate();
        dateArr.push({
          date: beforeDate,
          month: full.month - 1,
          disable: true
        });
      }

      return dateArr;
    }
    /**
     * 获取本月天数
     */

  }, {
    key: "_currentMonthDys",
    value: function _currentMonthDys(dateData, full) {
      var _this = this;

      var dateArr = [];
      var fullDate = this.date.fullDate;

      var _loop = function _loop(i) {
        var isinfo = false;
        var nowDate = full.year + '-' + (full.month < 10 ? full.month : full.month) + '-' + (i < 10 ? '0' + i : i); // 是否今天

        var isDay = fullDate === nowDate; // 获取打点信息

        var info = _this.selected && _this.selected.find(function (item) {
          if (_this.dateEqual(nowDate, item.date)) {
            return item;
          }
        }); // 日期禁用


        var disableBefore = true;
        var disableAfter = true;

        if (_this.startDate) {
          // let dateCompBefore = this.dateCompare(this.startDate, fullDate)
          // disableBefore = this.dateCompare(dateCompBefore ? this.startDate : fullDate, nowDate)
          disableBefore = _this.dateCompare(_this.startDate, nowDate);
        }

        if (_this.endDate) {
          // let dateCompAfter = this.dateCompare(fullDate, this.endDate)
          // disableAfter = this.dateCompare(nowDate, dateCompAfter ? this.endDate : fullDate)
          disableAfter = _this.dateCompare(nowDate, _this.endDate);
        }

        var multiples = _this.multipleStatus.data;
        var checked = false;
        var multiplesStatus = -1;

        if (_this.range) {
          if (multiples) {
            multiplesStatus = multiples.findIndex(function (item) {
              return _this.dateEqual(item, nowDate);
            });
          }

          if (multiplesStatus !== -1) {
            checked = true;
          }
        }

        var data = {
          fullDate: nowDate,
          year: full.year,
          date: i,
          multiple: _this.range ? checked : false,
          beforeMultiple: _this.isLogicBefore(nowDate, _this.multipleStatus.before, _this.multipleStatus.after),
          afterMultiple: _this.isLogicAfter(nowDate, _this.multipleStatus.before, _this.multipleStatus.after),
          month: full.month,
          disable: !(disableBefore && disableAfter),
          isDay: isDay,
          userChecked: false
        };

        if (info) {
          data.extraInfo = info;
        }

        dateArr.push(data);
      };

      for (var i = 1; i <= dateData; i++) {
        _loop(i);
      }

      return dateArr;
    }
    /**
     * 获取下月天数
     */

  }, {
    key: "_getNextMonthDays",
    value: function _getNextMonthDays(surplus, full) {
      var dateArr = [];

      for (var i = 1; i < surplus + 1; i++) {
        dateArr.push({
          date: i,
          month: Number(full.month) + 1,
          disable: true
        });
      }

      return dateArr;
    }
    /**
     * 获取当前日期详情
     * @param {Object} date
     */

  }, {
    key: "getInfo",
    value: function getInfo(date) {
      var _this2 = this;

      if (!date) {
        date = new Date();
      }

      var dateInfo = this.canlender.find(function (item) {
        return item.fullDate === _this2.getDate(date).fullDate;
      });
      return dateInfo;
    }
    /**
     * 比较时间大小
     */

  }, {
    key: "dateCompare",
    value: function dateCompare(startDate, endDate) {
      // 计算截止时间
      startDate = new Date(startDate.replace('-', '/').replace('-', '/')); // 计算详细项的截止时间

      endDate = new Date(endDate.replace('-', '/').replace('-', '/'));

      if (startDate <= endDate) {
        return true;
      } else {
        return false;
      }
    }
    /**
     * 比较时间是否相等
     */

  }, {
    key: "dateEqual",
    value: function dateEqual(before, after) {
      // 计算截止时间
      before = new Date(before.replace('-', '/').replace('-', '/')); // 计算详细项的截止时间

      after = new Date(after.replace('-', '/').replace('-', '/'));

      if (before.getTime() - after.getTime() === 0) {
        return true;
      } else {
        return false;
      }
    }
    /**
     *  比较真实起始日期
     */

  }, {
    key: "isLogicBefore",
    value: function isLogicBefore(currentDay, before, after) {
      var logicBefore = before;

      if (before && after) {
        logicBefore = this.dateCompare(before, after) ? before : after;
      }

      return this.dateEqual(logicBefore, currentDay);
    }
  }, {
    key: "isLogicAfter",
    value: function isLogicAfter(currentDay, before, after) {
      var logicAfter = after;

      if (before && after) {
        logicAfter = this.dateCompare(before, after) ? after : before;
      }

      return this.dateEqual(logicAfter, currentDay);
    }
    /**
     * 获取日期范围内所有日期
     * @param {Object} begin
     * @param {Object} end
     */

  }, {
    key: "geDateAll",
    value: function geDateAll(begin, end) {
      var arr = [];
      var ab = begin.split('-');
      var ae = end.split('-');
      var db = new Date();
      db.setFullYear(ab[0], ab[1] - 1, ab[2]);
      var de = new Date();
      de.setFullYear(ae[0], ae[1] - 1, ae[2]);
      var unixDb = db.getTime() - 24 * 60 * 60 * 1000;
      var unixDe = de.getTime() - 24 * 60 * 60 * 1000;

      for (var k = unixDb; k <= unixDe;) {
        k = k + 24 * 60 * 60 * 1000;
        arr.push(this.getDate(new Date(parseInt(k))).fullDate);
      }

      return arr;
    }
    /**
     *  获取多选状态
     */

  }, {
    key: "setMultiple",
    value: function setMultiple(fullDate) {
      var _this$multipleStatus = this.multipleStatus,
          before = _this$multipleStatus.before,
          after = _this$multipleStatus.after;
      if (!this.range) return;

      if (before && after) {
        if (!this.lastHover) {
          this.lastHover = true;
          return;
        }

        this.multipleStatus.before = fullDate;
        this.multipleStatus.after = '';
        this.multipleStatus.data = [];
        this.multipleStatus.fulldate = '';
        this.lastHover = false;
      } else {
        if (!before) {
          this.multipleStatus.before = fullDate;
          this.lastHover = false;
        } else {
          this.multipleStatus.after = fullDate;

          if (this.dateCompare(this.multipleStatus.before, this.multipleStatus.after)) {
            this.multipleStatus.data = this.geDateAll(this.multipleStatus.before, this.multipleStatus.after);
          } else {
            this.multipleStatus.data = this.geDateAll(this.multipleStatus.after, this.multipleStatus.before);
          }

          this.lastHover = true;
        }
      }

      this._getWeek(fullDate);
    }
    /**
     *  鼠标 hover 更新多选状态
     */

  }, {
    key: "setHoverMultiple",
    value: function setHoverMultiple(fullDate) {
      var _this$multipleStatus2 = this.multipleStatus,
          before = _this$multipleStatus2.before,
          after = _this$multipleStatus2.after;
      if (!this.range) return;
      if (this.lastHover) return;

      if (!before) {
        this.multipleStatus.before = fullDate;
      } else {
        this.multipleStatus.after = fullDate;

        if (this.dateCompare(this.multipleStatus.before, this.multipleStatus.after)) {
          this.multipleStatus.data = this.geDateAll(this.multipleStatus.before, this.multipleStatus.after);
        } else {
          this.multipleStatus.data = this.geDateAll(this.multipleStatus.after, this.multipleStatus.before);
        }
      }

      this._getWeek(fullDate);
    }
    /**
     * 更新默认值多选状态
     */

  }, {
    key: "setDefaultMultiple",
    value: function setDefaultMultiple(before, after) {
      this.multipleStatus.before = before;
      this.multipleStatus.after = after;

      if (before && after) {
        if (this.dateCompare(before, after)) {
          this.multipleStatus.data = this.geDateAll(before, after);

          this._getWeek(after);
        } else {
          this.multipleStatus.data = this.geDateAll(after, before);

          this._getWeek(before);
        }
      }
    }
    /**
     * 获取每周数据
     * @param {Object} dateData
     */

  }, {
    key: "_getWeek",
    value: function _getWeek(dateData) {
      var _this$getDate = this.getDate(dateData),
          fullDate = _this$getDate.fullDate,
          year = _this$getDate.year,
          month = _this$getDate.month,
          date = _this$getDate.date,
          day = _this$getDate.day;

      var firstDay = new Date(year, month - 1, 1).getDay();
      var currentDay = new Date(year, month, 0).getDate();
      var dates = {
        lastMonthDays: this._getLastMonthDays(firstDay, this.getDate(dateData)),
        // 上个月末尾几天
        currentMonthDys: this._currentMonthDys(currentDay, this.getDate(dateData)),
        // 本月天数
        nextMonthDays: [],
        // 下个月开始几天
        weeks: []
      };
      var canlender = [];
      var surplus = 42 - (dates.lastMonthDays.length + dates.currentMonthDys.length);
      dates.nextMonthDays = this._getNextMonthDays(surplus, this.getDate(dateData));
      canlender = canlender.concat(dates.lastMonthDays, dates.currentMonthDys, dates.nextMonthDays);
      var weeks = {}; // 拼接数组  上个月开始几天 + 本月天数+ 下个月开始几天

      for (var i = 0; i < canlender.length; i++) {
        if (i % 7 === 0) {
          weeks[parseInt(i / 7)] = new Array(7);
        }

        weeks[parseInt(i / 7)][i % 7] = canlender[i];
      }

      this.canlender = canlender;
      this.weeks = weeks;
    } //静态方法
    // static init(date) {
    // 	if (!this.instance) {
    // 		this.instance = new Calendar(date);
    // 	}
    // 	return this.instance;
    // }

  }]);

  return Calendar;
}();

var _default = Calendar;
exports.default = _default;

/***/ }),

/***/ 5:
/*!************************!*\
  !*** ./src/pages.json ***!
  \************************/
/*! no static exports found */
/***/ (function(module, exports) {



/***/ })

}]);
//# sourceMappingURL=../../.sourcemap/mp-weixin/common/vendor.js.map