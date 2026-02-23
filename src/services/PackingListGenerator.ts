import { DailyForecast, PackingList, TripType, LuggageType, PackingItem, CategoryName } from '../types';

export class PackingListGenerator {
  generate(
    forecast: DailyForecast[],
    tripType: TripType,
    luggageType: LuggageType
  ): PackingList {
    const items: Map<CategoryName, PackingItem[]> = new Map();
    
    // Initialize categories
    const categories: CategoryName[] = [
      'Clothing',
      'Toiletries',
      'Electronics',
      'Documents',
      'Medications',
      'Accessories'
    ];
    categories.forEach(cat => items.set(cat, []));

    // Add base items
    this.addBaseItems(items);
    
    // Add weather-based items
    this.addWeatherBasedItems(items, forecast);
    
    // Add trip-type-specific items
    this.addTripTypeItems(items, tripType);
    
    // Apply luggage constraints
    if (luggageType === 'Carry-on') {
      this.applyCarryOnLimit(items);
    }

    return {
      categories: categories.map(name => ({
        name,
        items: items.get(name) || []
      }))
    };
  }

  private addBaseItems(items: Map<CategoryName, PackingItem[]>): void {
    items.get('Documents')?.push(
      { id: 'doc-1', name: 'Passport/ID', quantity: 1, checked: false },
      { id: 'doc-2', name: 'Travel tickets', quantity: 1, checked: false }
    );
    items.get('Electronics')?.push(
      { id: 'elec-1', name: 'Phone charger', quantity: 1, checked: false },
      { id: 'elec-2', name: 'Power bank', quantity: 1, checked: false }
    );
    items.get('Toiletries')?.push(
      { id: 'toil-1', name: 'Toothbrush', quantity: 1, checked: false },
      { id: 'toil-2', name: 'Toothpaste', quantity: 1, checked: false },
      { id: 'toil-3', name: 'Deodorant', quantity: 1, checked: false }
    );
    items.get('Medications')?.push(
      { id: 'med-1', name: 'Pain reliever', quantity: 1, checked: false }
    );
  }

  private addWeatherBasedItems(items: Map<CategoryName, PackingItem[]>, forecast: DailyForecast[]): void {
    const avgTemp = forecast.reduce((sum, f) => sum + (f.tempHigh + f.tempLow) / 2, 0) / forecast.length;
    const hasRain = forecast.some(f => f.precipitation > 30);
    
    if (avgTemp < 50) {
      items.get('Clothing')?.push(
        { id: 'cloth-cold-1', name: 'Warm jacket', quantity: 1, checked: false, reason: 'Cold weather' },
        { id: 'cloth-cold-2', name: 'Sweaters', quantity: 2, checked: false, reason: 'Cold weather' },
        { id: 'cloth-cold-3', name: 'Long pants', quantity: 3, checked: false, reason: 'Cold weather' }
      );
      items.get('Accessories')?.push(
        { id: 'acc-cold-1', name: 'Gloves', quantity: 1, checked: false, reason: 'Cold weather' },
        { id: 'acc-cold-2', name: 'Scarf', quantity: 1, checked: false, reason: 'Cold weather' }
      );
    } else if (avgTemp < 70) {
      items.get('Clothing')?.push(
        { id: 'cloth-mod-1', name: 'Light jacket', quantity: 1, checked: false, reason: 'Moderate weather' },
        { id: 'cloth-mod-2', name: 'Long sleeve shirts', quantity: 2, checked: false, reason: 'Moderate weather' },
        { id: 'cloth-mod-3', name: 'Jeans/pants', quantity: 2, checked: false, reason: 'Moderate weather' }
      );
    } else {
      items.get('Clothing')?.push(
        { id: 'cloth-warm-1', name: 'T-shirts', quantity: 4, checked: false, reason: 'Warm weather' },
        { id: 'cloth-warm-2', name: 'Shorts', quantity: 3, checked: false, reason: 'Warm weather' },
        { id: 'cloth-warm-3', name: 'Sandals', quantity: 1, checked: false, reason: 'Warm weather' }
      );
      items.get('Accessories')?.push(
        { id: 'acc-warm-1', name: 'Sunglasses', quantity: 1, checked: false, reason: 'Sunny weather' },
        { id: 'acc-warm-2', name: 'Hat', quantity: 1, checked: false, reason: 'Sun protection' }
      );
      items.get('Toiletries')?.push(
        { id: 'toil-warm-1', name: 'Sunscreen', quantity: 1, checked: false, reason: 'Sun protection' }
      );
    }
    
    if (hasRain) {
      items.get('Accessories')?.push(
        { id: 'acc-rain-1', name: 'Umbrella', quantity: 1, checked: false, reason: 'Rainy forecast' },
        { id: 'acc-rain-2', name: 'Rain jacket', quantity: 1, checked: false, reason: 'Rainy forecast' }
      );
    }
    
    // Add underwear and socks
    items.get('Clothing')?.push(
      { id: 'cloth-base-1', name: 'Underwear', quantity: forecast.length + 1, checked: false },
      { id: 'cloth-base-2', name: 'Socks', quantity: forecast.length + 1, checked: false }
    );
  }

  private addTripTypeItems(items: Map<CategoryName, PackingItem[]>, tripType: TripType): void {
    switch (tripType) {
      case 'Business':
        items.get('Clothing')?.push(
          { id: 'cloth-biz-1', name: 'Business suit', quantity: 1, checked: false, reason: 'Business trip' },
          { id: 'cloth-biz-2', name: 'Dress shirts', quantity: 2, checked: false, reason: 'Business trip' },
          { id: 'cloth-biz-3', name: 'Dress shoes', quantity: 1, checked: false, reason: 'Business trip' }
        );
        items.get('Electronics')?.push(
          { id: 'elec-biz-1', name: 'Laptop', quantity: 1, checked: false, reason: 'Business trip' },
          { id: 'elec-biz-2', name: 'Laptop charger', quantity: 1, checked: false, reason: 'Business trip' }
        );
        items.get('Documents')?.push(
          { id: 'doc-biz-1', name: 'Business cards', quantity: 1, checked: false, reason: 'Business trip' }
        );
        break;
      case 'Family Leisure':
        items.get('Accessories')?.push(
          { id: 'acc-fam-1', name: 'Kids entertainment', quantity: 1, checked: false, reason: 'Family trip' },
          { id: 'acc-fam-2', name: 'Snacks', quantity: 1, checked: false, reason: 'Family trip' }
        );
        items.get('Medications')?.push(
          { id: 'med-fam-1', name: 'First aid kit', quantity: 1, checked: false, reason: 'Family trip' }
        );
        break;
      case 'Group Leisure':
      case 'Alone Leisure':
        items.get('Electronics')?.push(
          { id: 'elec-lei-1', name: 'Camera', quantity: 1, checked: false, reason: 'Leisure trip' }
        );
        items.get('Clothing')?.push(
          { id: 'cloth-lei-1', name: 'Casual outfits', quantity: 3, checked: false, reason: 'Leisure trip' }
        );
        break;
    }
  }

  private applyCarryOnLimit(items: Map<CategoryName, PackingItem[]>): void {
    let totalItems = 0;
    items.forEach(categoryItems => {
      totalItems += categoryItems.length;
    });
    
    if (totalItems > 20) {
      // Prioritize essential categories
      const priorities: CategoryName[] = ['Documents', 'Medications', 'Electronics', 'Toiletries', 'Clothing', 'Accessories'];
      let currentCount = 0;
      
      priorities.forEach(category => {
        const categoryItems = items.get(category) || [];
        const allowedCount = Math.min(categoryItems.length, 20 - currentCount);
        items.set(category, categoryItems.slice(0, allowedCount));
        currentCount += allowedCount;
      });
    }
  }
}

export default new PackingListGenerator();
