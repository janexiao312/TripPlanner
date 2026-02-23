import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { PackingList, PackingItem, CategoryName } from '../../types';

interface Props {
  packingList: PackingList;
  onUpdate: (packingList: PackingList) => void;
}

const PackingListTab: React.FC<Props> = ({ packingList, onUpdate }) => {
  const [newItemName, setNewItemName] = useState('');
  const [addingToCategory, setAddingToCategory] = useState<CategoryName | null>(null);

  const toggleItem = (categoryName: CategoryName, itemId: string) => {
    const updatedCategories = packingList.categories.map((category) => {
      if (category.name === categoryName) {
        return {
          ...category,
          items: category.items.map((item) =>
            item.id === itemId ? { ...item, checked: !item.checked } : item
          ),
        };
      }
      return category;
    });
    onUpdate({ categories: updatedCategories });
  };

  const deleteItem = (categoryName: CategoryName, itemId: string) => {
    const updatedCategories = packingList.categories.map((category) => {
      if (category.name === categoryName) {
        return {
          ...category,
          items: category.items.filter((item) => item.id !== itemId),
        };
      }
      return category;
    });
    onUpdate({ categories: updatedCategories });
  };

  const addItem = (categoryName: CategoryName) => {
    if (!newItemName.trim()) return;

    const updatedCategories = packingList.categories.map((category) => {
      if (category.name === categoryName) {
        const newItem: PackingItem = {
          id: `custom-${Date.now()}`,
          name: newItemName,
          quantity: 1,
          checked: false,
        };
        return {
          ...category,
          items: [...category.items, newItem],
        };
      }
      return category;
    });
    onUpdate({ categories: updatedCategories });
    setNewItemName('');
    setAddingToCategory(null);
  };

  return (
    <View className="p-6">
      {packingList.categories.map((category) => (
        <View key={category.name} className="mb-6">
          <View className="flex-row justify-between items-center mb-3">
            <Text className="text-lg font-bold text-gray-800">{category.name}</Text>
            <TouchableOpacity
              onPress={() => setAddingToCategory(category.name)}
              className="px-3 py-1 bg-blue-500 rounded"
            >
              <Text className="text-white text-sm">+ Add</Text>
            </TouchableOpacity>
          </View>

          {addingToCategory === category.name && (
            <View className="flex-row mb-3 gap-2">
              <TextInput
                className="flex-1 border border-gray-300 rounded px-3 py-2"
                placeholder="Item name"
                value={newItemName}
                onChangeText={setNewItemName}
              />
              <TouchableOpacity
                onPress={() => addItem(category.name)}
                className="px-4 py-2 bg-green-500 rounded"
              >
                <Text className="text-white font-semibold">Add</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setAddingToCategory(null);
                  setNewItemName('');
                }}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                <Text className="text-gray-700 font-semibold">Cancel</Text>
              </TouchableOpacity>
            </View>
          )}

          {category.items.map((item) => (
            <View
              key={item.id}
              className="flex-row items-center justify-between py-3 border-b border-gray-100"
            >
              <TouchableOpacity
                className="flex-1 flex-row items-center"
                onPress={() => toggleItem(category.name, item.id)}
              >
                <View
                  className={`w-6 h-6 rounded border-2 mr-3 items-center justify-center ${
                    item.checked ? 'bg-blue-500 border-blue-500' : 'border-gray-300'
                  }`}
                >
                  {item.checked && <Text className="text-white font-bold">✓</Text>}
                </View>
                <View className="flex-1">
                  <Text className={`text-base ${item.checked ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                    {item.name} {item.quantity > 1 && `(${item.quantity})`}
                  </Text>
                  {item.reason && (
                    <Text className="text-xs text-gray-500 mt-1">{item.reason}</Text>
                  )}
                </View>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => deleteItem(category.name, item.id)}
                className="ml-2 px-3 py-1"
              >
                <Text className="text-red-500 font-semibold">Delete</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      ))}
    </View>
  );
};

export default PackingListTab;
