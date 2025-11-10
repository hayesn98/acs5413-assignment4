import { FlatList } from 'react-native';
import ApplicationGridTile from '../components/ApplicationGridTile';

import { APPLICATIONS } from '../data/appdata';

function ApplicationGridScreen({ navigation }) {
  function renderApplicationItem(itemData) {
    function pressHandler() {
      navigation.navigate('AppDescription', {
        categoryId: itemData.item.id,
      });
    }

    return (
      <ApplicationGridTile
        title={itemData.item.title}
        color={itemData.item.color}
        onPress={pressHandler}
        image={itemData.item.image}
      />
    );
  }

  return (
    <FlatList
      data={APPLICATIONS}
      keyExtractor={(item) => item.id}
      renderItem={renderApplicationItem}
      numColumns={2}
    />
  );
}

export default ApplicationGridScreen;
