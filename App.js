import { StyleSheet, Text, View, TextInput, Pressable } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [result, setResult] = useState('');

  const handleAddition = () => {
    setResult(parseFloat(num1) + parseFloat(num2));
  };

  const handleSubtraction = () => {
    setResult(parseFloat(num1) - parseFloat(num2));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Result: {result}</Text>
      
      <TextInput
        style={[styles.input, styles.text]}
        value={num1}
        onChangeText={setNum1}
        keyboardType="numeric"
      />
      
      <TextInput
        style={[styles.input, styles.text]}
        value={num2}
        onChangeText={setNum2}
        keyboardType="numeric"
      />
      
      <View style={{ flexDirection: 'row' }}>
        <Pressable style={styles.button} onPress={handleAddition}>
          <Text style={styles.text}>+</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={handleSubtraction}>
          <Text style={styles.text}>-</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#666565',
    width: 200,
    height: 40,
  },
  text: {
    fontSize: 18,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    margin: 10,
  },
});
