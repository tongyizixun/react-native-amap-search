<!--
 * @Author: 刘利军
 * @Date: 2023-07-21 19:28:26
 * @LastEditors: 刘利军
 * @LastEditTime: 2023-11-06 15:01:46
 * @Description: 
 * @PageName: 
-->

# @unif/react-native-amap-search

amap search

## 安装

```sh
npm install @unif/react-native-amap-search
or
yarn add @unif/react-native-amap-search

# ios 项目需要更新 pods
cd ios
pod install

```

## 使用

# 添加高德key
-ios
1. [获取高德key](https://lbs.amap.com/api/ios-sdk/guide/create-project/get-key) 
2. 在AppDelegate.m 引入头文件并设置高德 Key 
```objectivec
#import <AMapFoundationKit/AMapFoundationKit.h>

[AMapServices sharedServices].apiKey = @"你的高德 Key";
```

-android
1. [获取高德key](https://lbs.amap.com/api/android-sdk/guide/create-project/get-key) 
2. AndroidManifest.xml（一般在 android\app\src\main\AndroidManifest.xml），添加如下代码

```java
<application>
  <meta-data android:name="com.amap.api.v2.apikey" android:value="你的高德 Key" />
</application>
```
- js，使用js可省略上面ios、android步骤
```js
init({ios:'',android:''});
```

关键字、周边、多边形搜索的参数对象中，`premium` 是必填布尔值；POI ID 搜索的第二个参数 `premium` 也必填。调用方必须显式传 `true` 开启高级搜索，或传 `false` 使用原有搜索行为。实现仍保留 `false` 默认值，用于未做类型检查的 JavaScript 调用漏传时关闭高级搜索。启用时 Key 需要具有对应权限，详见[高德 Android 官方说明](https://a.amap.com/lbs/static/unzip/Android_Map_Doc/Search/com/amap/api/services/poisearch/PoiSearchV2.Query.html)。

Android 使用 `PoiSearchV2.PremiumType.ENTIRETY`；iOS 固定使用 `AMapSearch 9.7.4`，由库内的扩展头文件补充 `searchType` 声明，启用时设置为 `AMapPOISearchTypeEntirety`。该 iOS 声明和取值依据 9.7.4 SDK 实现核验，升级 SDK 时需要重新核对。

```js
await aMapPOIKeywordsSearch({ keyword: '星巴克', city: '上海市', premium: true });
await aMapPOIIDSearch('B0FFHD1L4T', true);
```

## 用法

1. 初始化
```js
import { init, aMapPOIAroundSearch, aMapPOIIDSearch, aMapPOIKeywordsSearch } from '@unif/react-native-amap-search';
await = init({ios:'', android:''});
```
2. 调用
```js
// 周边搜索
const res = await =  aMapPOIAroundSearch({
      keyword: '星巴克',
      type: '咖啡店',
      city: '上海市',
      latitude: 31.223333,
      longitude: 121.222222,
      currentPage: 1,
      pageSize: 25,
      radius: 500,
      premium: false,
});

```

## 文档
[查看](https://eudmtest.upbuy.com.cn/js_control/plugindoc/docs/api/amap#%E8%8E%B7%E5%8F%96%E5%9C%B0%E5%9B%BE%E6%95%B0%E6%8D%AE)

## Contributing

See the [contributing guide](CONTRIBUTING.md) to learn how to contribute to the repository and the development workflow.

## License

MIT

---

Made with [create-react-native-library](https://github.com/callstack/react-native-builder-bob)
