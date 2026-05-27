let promisify = (api) => {
  return (options, ...params) => {
    return new Promise((resolve, reject) => {
      api(Object.assign({}, options, {
        success: resolve,
        fail: reject
      }), ...params);
    });
  }
};

let count = 0;

/**
 * 统一请求：POST 使用 JSON（后端 RequestWrapper 从 JSON 解析参数）
 */
let myRequest = (params) => {
  count++;

  uni.showLoading({
    title: "加载中...",
    mask: true
  });
  let hostHead = getApp().globalData.hostHead || "";
  if (params.url != null && !(params.url.startsWith("http://") || params.url.startsWith("https://")))
    params.url = hostHead + params.url;

  let method = (params.method || "GET").toUpperCase();
  let header = Object.assign({
    "content-type": "application/json;charset=UTF-8"
  }, params.header || {});

  let data = params.data;
  if (data != null && typeof data === "object") {
    data = JSON.stringify(data);
  }

  return new Promise((resolve, reject) => {
    uni.request({
      url: params.url,
      method: method,
      data: data,
      header: header,
      success(result) {
        resolve(result.data);
      },
      fail(err) {
        reject(err);
      },
      complete() {
        count--;
        if (count <= 0)
          uni.hideLoading();
      }
    });
  });
};


export default {
  myRequest
}
