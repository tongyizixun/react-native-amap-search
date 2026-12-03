#import <AMapSearchKit/AMapSearchObj.h>

// AMapSearch 9.7.4 已实现该属性但未公开声明；取值 1 对应 entirety_poi 请求。
typedef NS_ENUM(NSInteger, AMapPOISearchType) {
  AMapPOISearchTypeEntirety = 1,
};

@interface AMapPOISearchBaseRequest (UnifPremium)
@property (nonatomic, assign) AMapPOISearchType searchType;
@end
