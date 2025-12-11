import React from 'react';
import { View, Text } from 'react-native';

function TaskDetails({ route }) {
  const { task } = route.params;

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: 'bold' }}>
        {task.title}
      </Text>
      <Text>ID: {task.id}</Text>
    </View>
  );
}

export default TaskDetails;