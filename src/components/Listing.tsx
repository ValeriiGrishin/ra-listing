import React from 'react';
import type { EtsyItem, ListingProps } from '../types';

const Listing = ({ items = [] }: ListingProps): React.JSX.Element => {
  const truncateTitle = (title: string): string => {
    if (!title) return '';
    if (title.length <= 50) return title;
    return `${title.slice(0, 50)}…`;
  };

  const formatPrice = (price: string, currencyCode: string): string => {
    const numPrice: string = parseFloat(price).toFixed(2);
    
    switch (currencyCode) {
      case 'USD':
        return `$${numPrice}`;
      case 'EUR':
        return `€${numPrice}`;
      case 'GBP':
        return `£${numPrice}`;
      default:
        return `${currencyCode} ${numPrice}`;
    }
  };

  const getStockClass = (quantity: number): 'stock-low' | 'stock-medium' | 'stock-high' => {
    if (quantity <= 10) return 'stock-low';
    if (quantity <= 20) return 'stock-medium';
    return 'stock-high';
  };

  return (
    <div className="product-grid">
      {items.map((item: EtsyItem) => {
        const {
          listing_id,
          MainImage,
          title,
          currency_code,
          price,
          quantity,
          is_digital,
        } = item;

        if (!listing_id || !MainImage?.url_570xN) {
          return null;
        }

        return (
          <div className="product-card" key={listing_id}>
            {is_digital && <span className="digital-badge">Digital</span>}
            <img
              src={MainImage.url_570xN}
              alt={truncateTitle(title)}
              className="product-image"
            />
            <div className="product-info">
              <h3 className="product-title">{truncateTitle(title)}</h3>
              <div className="price-container">
                <div className="product-price">
                  {formatPrice(price, currency_code)}
                </div>
                <span className={`stock-badge ${getStockClass(quantity)}`}>
                  {quantity} left
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Listing;