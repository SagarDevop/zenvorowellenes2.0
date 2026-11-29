import React from 'react';
import { TrendingNowBanner } from './TrendingNowBanner';

/**
 * Backward-compatible wrapper for promotional banner.
 */
export const DiwaliSaleSection = (props) => {
  return <TrendingNowBanner {...props} />;
};

export default DiwaliSaleSection;
