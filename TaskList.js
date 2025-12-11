import React, { useState, useEffect } from 'react';
import { View, Text, Button, TouchableOpacity } from 'react-native';

function TaskList({ navigation, route }) {
  const [tasks, setTasks] = useState([]);
  
  useEffect(() => {
    if (route.params?.newTaskTitle) {
      const newTask = { id: Date.now(), title: route.params.newTaskTitle };
      setTasks(prevTasks => [...prevTasks, newTask]);
      navigation.setParams({ newTaskTitle: undefined });
    }
  }, [route.params?.newTaskTitle]);

  return (
    <View style={{ flex: 1, padding: 10 }}>
      {tasks.map((t, index) => (
        <TouchableOpacity 
          key={index} 
          onPress={() => navigation.navigate("TaskDetails", { task: t })}
          style={{ padding: 8, borderBottomWidth: 1 }}
        >
          <Text>{t.title}</Text>
        </TouchableOpacity>
      ))}

      <Button 
        title="Ajouter"
        onPress={() => navigation.navigate("AddTask")}
      />
    </View>
  );
}
export default TaskList;