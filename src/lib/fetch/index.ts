"use client";

// Extend the Window interface to include flutter_inappwebview
import Toast from "@/components/toast";
import localStorage from "@/lib/localStorage";
import { BASE_PATH } from "@/const";
import Cookie from "../cookie";

declare global {
  interface Window {
    flutter_inappwebview?: {
      callHandler: (handlerName: string, ...args: any[]) => void;
    };
  }
}

// 指定请求地址
type UseFetchProps = {
  url: string;
  method?: "get" | "post" | "put" | "head" | "options" | "delete";
  params?: any;
  options?: any; // fetch 请求的 options
  token?: string; // 请求令牌
  directResponse?: boolean; // 新增参数：直接返回 response
};

export const goLogin = () => {
  Cookie.deleteCookie("loginFree");
  Cookie.deleteCookie("password");
  Cookie.deleteCookie("username");
  localStorage.clear();
  setTimeout(() => {
    const _path = `${BASE_PATH}/login`;
    if (window.location.pathname !== _path) {
      window.location.href = _path;
    }
  }, 300);
};

const isFile = (method: string, data: any) => {
  if (
    method === "post" &&
    Object.prototype.toString.call(data) === "[object FormData]"
  ) {
    return true;
  } else {
    return false;
  }
};

export const _fetch = async ({
  url,
  method = "get",
  params = {},
  options = {},
}: UseFetchProps) => {
  try {
    let _url = "";
    let _options = {};
    const { headers = {}, directResponse = false, ...otherOptions } = options;
    const lowerMethod = method?.toLocaleLowerCase();
    const token = localStorage.getItem("token");
    const _isFile = isFile(method, params);

    if (["get", "delete"].includes(lowerMethod)) {
      const queryString = new URLSearchParams(params).toString();
      if (queryString) {
        _url = url + "?" + queryString;
      } else {
        _url = url;
      }

      _options = {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "X-Access-Token": token,
          ...headers,
        },
        ...otherOptions,
        method: method?.toLocaleUpperCase(),
      };
    } else {
      _url = url;
      _options = {
        body: _isFile ? params : JSON.stringify(params),
        ...otherOptions,
        method: method?.toLocaleUpperCase(),
        headers: {
          "X-Access-Token": token,
          ...headers,
        },
      };

      if (!_isFile) {
        _options = {
          ..._options,
          headers: {
            "Content-Type": headers["Content-type"] || "application/json",
            "X-Access-Token": token,
            ...headers,
          },
        };
      }
    }

    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    let host_url = _url;

    if (apiUrl) {
      host_url = apiUrl + _url;
    }

    const response = await fetch(host_url, _options);

    // 如果 directResponse 为 true，直接返回 response
    if (directResponse) {
      return response;
    }

    const { status } = response;

    if (status === 401) {
      Toast.dismiss(401);
      Toast.error("登录已过期，请重新登录");
      goLogin();
      return { 
        success: false, 
        code: 401, 
        message: "登录已过期，请重新登录",
        error: "登录已过期，请重新登录"
      };
    }

    const jsonData = await response.json();
    const { code, message, success, data, error } = jsonData;

    // if (!success) {
    //   Toast.error(message || error);
    // }

    if ([401, 402, 403, 405, 406].includes(code)) {
      goLogin();
    }

    // 返回统一格式
    return {
      success,
      code,
      message,
      data,
      error,
      timestamp: jsonData.timestamp,
    };
  } catch (error) {
    console.log("log=error=========>>>", error);
    return {
      success: false,
      code: 500,
      message: "系统异常，维护中...",
      error: error instanceof Error ? error.message : "Unknown error"
    };
  }
};

export const get = async (url: string, params = {}, options = {}) => {
  // Filter out undefined and null values from params
  const filteredParams = Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== undefined && value !== null
    )
  );

  return await _fetch({
    url,
    method: "get",
    params: filteredParams,
    options,
  });
};

export const post = async (url: string, params = {}, options = {}) => {
  return await _fetch({
    url,
    method: "post",
    params,
    options,
  });
};

export const put = async (url: string, params = {}, options = {}) => {
  return await _fetch({
    url,
    method: "put",
    params,
    options,
  });
};

export const del = async (url: string, params = {}, options = {}) => {
  return await _fetch({
    url,
    method: "delete",
    params,
    options,
  });
};
