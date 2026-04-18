import React from 'react';
import './App.css';
import Listing from './components/Listing';
import data from './data/etsy.json';
import type { EtsyItem } from './types';


const typedData = data as EtsyItem[];

function App(): React.JSX.Element {
  return (
    <div className="container">
      <Listing items={typedData} />
    </div>
  );
}

export default App;