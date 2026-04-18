export interface MainImage {
  url_570xN: string;
}

export interface EtsyItem {
  listing_id: number;
  url: string;
  MainImage: MainImage;
  title: string;
  currency_code: string;
  price: string;
  quantity: number;
  is_digital: boolean;
}

export interface ListingProps {
  items?: EtsyItem[];
}