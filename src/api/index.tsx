import { NativeModules, Platform } from 'react-native';

import type {
  AMapDistrictSearchParams,
  AMapInputTipsSearchType,
  AMapPOIAroundSearchType,
  AMapPOIKeywordsSearchType,
  AMapPOIPolygonSearchType,
  AMapReGeocodeSearchParams,
  AMapRegeoSearchParams,
  AMapRoutePOISearchType,
  AppType,
  ReactNativeAmapSearchType,
} from '../types';

const LINKING_ERROR =
  `The package 'react-native-amap-search' doesn't seem to be linked. Make sure: \n\n` +
  Platform.select({ ios: "- You have run 'pod install'\n", default: '' }) +
  '- You rebuilt the app after installing the package\n' +
  '- You are not using Expo Go\n';

const AmapSearch: ReactNativeAmapSearchType = NativeModules.AmapSearch
  ? NativeModules.AmapSearch
  : new Proxy(
      {},
      {
        get() {
          throw new Error(LINKING_ERROR);
        },
      }
    );

// 初始化
export const init = async (data: AppType) => {
  return AmapSearch.initSDK(Platform.select(data) || '');
};

// poi搜索
export const aMapPOIKeywordsSearch = async ({
  keyword = '',
  types = '',
  city = '',
  currentPage = 1,
  pageSize = 10,
  cityLimit = false,
  premium = false,
}: AMapPOIKeywordsSearchType) => {
  return AmapSearch.aMapPOIKeywordsSearch(
    keyword,
    types,
    city,
    currentPage,
    pageSize,
    cityLimit,
    premium
  );
};

// 沿途道路搜索
export const aMapRoutePOISearch = async ({
  fromPoint,
  toPoint,
  mode = 0,
  type = 0,
  range = 250,
}: AMapRoutePOISearchType) => {
  return AmapSearch.aMapRoutePOISearch(fromPoint, toPoint, mode, type, range);
};

// 多边形搜索
export const aMapPOIPolygonSearch = async ({
  points,
  keyword = '',
  types = '',
  city = '',
  currentPage = 1,
  pageSize = 10,
  premium = false,
}: AMapPOIPolygonSearchType) => {
  return AmapSearch.aMapPOIPolygonSearch(
    keyword,
    types,
    city,
    points,
    currentPage,
    pageSize,
    premium
  );
};

// 周边搜索
export const aMapPOIAroundSearch = async ({
  latitude,
  longitude,
  keyword = '',
  types = '',
  city = '',
  radius = 10000,
  currentPage = 1,
  pageSize = 10,
  premium = false,
}: AMapPOIAroundSearchType) => {
  return AmapSearch.aMapPOIAroundSearch(
    keyword,
    types,
    city,
    latitude,
    longitude,
    currentPage,
    pageSize,
    radius,
    premium
  );
};

// 搜索提示
export const aMapPOIInputTipsSearch = async ({
  keyword = '',
  city = '',
  types = '',
  latitude = 0,
  longitude = 0,
}: AMapInputTipsSearchType) => {
  return await AmapSearch.aMapPOIInputTipsSearch(
    keyword,
    city,
    types,
    latitude,
    longitude
  );
};

/** ID 搜索；premium 必填，传 false 关闭，启用需要 Key 具有高级搜索权限。 */
export const aMapPOIIDSearch: ReactNativeAmapSearchType['aMapPOIIDSearch'] =
  async (id, premium = false) => {
    return AmapSearch.aMapPOIIDSearch(id, premium);
  };

// 逆地理编码
export const AMapReGeocodeSearch = async ({
  latitude,
  longitude,
  radius = 1000,
  latLonType = 'AMAP',
  extensions = 'all',
  poiType = '',
  mode = 'distance',
}: AMapReGeocodeSearchParams) => {
  return await AmapSearch.AMapReGeocodeSearch(
    latitude,
    longitude,
    radius,
    latLonType,
    extensions,
    poiType,
    mode
  );
};

// 地理编码
export const AMapGeocodeSearch = async ({
  name,
  city = '',
  country = '',
}: AMapRegeoSearchParams) => {
  return AmapSearch.AMapGeocodeSearch(name, city, country);
};

// 城区获取
export const AMapDistrictSearch = async ({
  keyword = '',
  pageSize = 20,
  currentPage = 1,
  subdistrict = 0,
}: AMapDistrictSearchParams) => {
  return await AmapSearch.aMapDistrictSearch(
    keyword,
    currentPage,
    pageSize,
    subdistrict
  );
};
