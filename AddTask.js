import React, { useState } from 'react';
import { View, TextInput, Button } from 'react-native';

function AddTask({ navigation }) {
  const [title, setTitle] = useState('');

  return (
    <View style={{ padding: 20 }}>
      <TextInput
        placeholder="Titre"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
      />
      <Button 
        title="Valider" 
        onPress={() => {
          if (title.trim()) {
            navigation.navigate("TaskList", { newTaskTitle: title.trim() });
          }
        }}
      />
    </View>
  );
}

export default AddTask;