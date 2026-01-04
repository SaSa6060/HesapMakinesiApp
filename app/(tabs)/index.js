import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Dimensions, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function App() {
  const [currentValue, setCurrentValue] = useState('0');
  const [operator, setOperator] = useState(null);
  const [previousValue, setPreviousValue] = useState(null);

  const handleTap = (type, value) => {
    if (type === 'number') {
      setCurrentValue(currentValue === '0' ? String(value) : currentValue + value);
    }
    if (type === 'operator') {
      setOperator(value);
      setPreviousValue(currentValue);
      setCurrentValue('0');
    }
    if (type === 'clear') {
      setCurrentValue('0');
      setOperator(null);
      setPreviousValue(null);
    }
    if (type === 'equal') {
      const current = parseFloat(currentValue);
      const previous = parseFloat(previousValue);
      if (operator === '+') setCurrentValue(String(previous + current));
      if (operator === '-') setCurrentValue(String(previous - current));
      if (operator === '*') setCurrentValue(String(previous * current));
      if (operator === '/') setCurrentValue(String(previous / current));
      setOperator(null);
      setPreviousValue(null);
    }
  };

  const renderButton = (text, type, value, color = '#2e2e2e') => (
    <TouchableOpacity 
      style={[styles.button, { backgroundColor: color }]} 
      onPress={() => handleTap(type, value)}
    >
      <Text style={styles.buttonText}>{text}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.background}>
        <SafeAreaView style={{ flex: 1 }}>
          <View style={styles.displayArea}>
            <Text style={styles.valueText}>{currentValue}</Text>
          </View>
          <View style={styles.buttonArea}>
            <View style={styles.row}>
              {renderButton('C', 'clear', null, '#ef4444')}
              {renderButton('±', 'operator', '+/-', '#475569')}
              {renderButton('%', 'operator', '%', '#475569')}
              {renderButton('÷', 'operator', '/', '#a855f7')}
            </View>
            <View style={styles.row}>{renderButton('7', 'number', 7)}{renderButton('8', 'number', 8)}{renderButton('9', 'number', 9)}{renderButton('×', 'operator', '*', '#a855f7')}</View>
            <View style={styles.row}>{renderButton('4', 'number', 4)}{renderButton('5', 'number', 5)}{renderButton('6', 'number', 6)}{renderButton('-', 'operator', '-', '#a855f7')}</View>
            <View style={styles.row}>{renderButton('1', 'number', 1)}{renderButton('2', 'number', 2)}{renderButton('3', 'number', 3)}{renderButton('+', 'operator', '+', '#a855f7')}</View>
            <View style={styles.row}>
              <TouchableOpacity style={[styles.button, styles.buttonDouble]} onPress={() => handleTap('number', 0)}>
                <Text style={styles.buttonText}>0</Text>
              </TouchableOpacity>
              {renderButton('.', 'number', '.')}
              {renderButton('=', 'equal', null, '#7c3aed')}
            </View>
          </View>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: { flex: 1 },
  displayArea: { flex: 1, justifyContent: 'flex-end', alignItems: 'flex-end', padding: 20 },
  valueText: { color: '#fff', fontSize: 80, fontWeight: '200' },
  buttonArea: { paddingBottom: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 15 },
  button: { width: width / 5, height: width / 5, borderRadius: width / 10, justifyContent: 'center', alignItems: 'center' },
  buttonDouble: { width: width / 2.2, alignItems: 'flex-start', paddingLeft: 35, backgroundColor: '#2e2e2e' },
  buttonText: { color: '#fff', fontSize: 30, fontWeight: '400' }
});