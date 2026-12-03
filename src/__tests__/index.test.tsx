import { NativeModules, Platform } from 'react-native';
import {
  aMapPOIAroundSearch,
  aMapPOIIDSearch,
  aMapPOIKeywordsSearch,
  aMapPOIPolygonSearch,
} from '../api';

jest.mock('react-native', () => ({
  NativeModules: {
    AmapSearch: {
      aMapPOIAroundSearch: jest.fn(),
      aMapPOIIDSearch: jest.fn(),
      aMapPOIKeywordsSearch: jest.fn(),
      aMapPOIPolygonSearch: jest.fn(),
    },
  },
  Platform: { OS: 'android', select: () => '' },
}));

const points = [{ latitude: 31.2, longitude: 121.4 }];
const searches = [
  {
    name: 'aMapPOIKeywordsSearch',
    call: (premium: boolean) =>
      aMapPOIKeywordsSearch({
        keyword: '咖啡',
        types: '050500',
        city: '上海',
        currentPage: 2,
        pageSize: 15,
        cityLimit: true,
        premium,
      }),
    args: ['咖啡', '050500', '上海', 2, 15, true],
  },
  {
    name: 'aMapPOIAroundSearch',
    call: (premium: boolean) =>
      aMapPOIAroundSearch({
        latitude: 31.2,
        longitude: 121.4,
        currentPage: 2,
        pageSize: 15,
        radius: 500,
        premium,
      }),
    args: ['', '', '', 31.2, 121.4, 2, 15, 500],
  },
  {
    name: 'aMapPOIPolygonSearch',
    call: (premium: boolean) => aMapPOIPolygonSearch({ points, premium }),
    args: ['', '', '', points, 1, 10],
  },
  {
    name: 'aMapPOIIDSearch',
    call: (premium: boolean) => aMapPOIIDSearch('B0FFHD1L4T', premium),
    args: ['B0FFHD1L4T'],
  },
];

describe.each(['android', 'ios'])('%s POI 搜索参数', (platform) => {
  beforeEach(() => {
    Object.defineProperty(Platform, 'OS', { value: platform });
    jest.clearAllMocks();
  });

  describe.each(searches)('$name', ({ name, call, args }) => {
    it.each([false, true])('premium=%s 的透传和结果', async (premium) => {
      const result = { count: 0, list: [] };
      const nativeSearch = NativeModules.AmapSearch[name];
      nativeSearch.mockResolvedValue(result);

      await expect(call(premium)).resolves.toBe(result);

      expect(nativeSearch).toHaveBeenCalledTimes(1);
      expect(nativeSearch).toHaveBeenCalledWith(...args, premium);
    });

    it('未做类型检查的 JavaScript 调用漏传时默认关闭', async () => {
      const nativeSearch = NativeModules.AmapSearch[name];
      nativeSearch.mockResolvedValue({ count: 0, list: [] });

      // @ts-expect-error 模拟 JavaScript 调用漏传必填参数。
      await call();

      expect(nativeSearch).toHaveBeenCalledWith(...args, false);
    });
  });
});
